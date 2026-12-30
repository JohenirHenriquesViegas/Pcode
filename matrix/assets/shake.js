        var RAD = Math.PI / 180;

        /* ---- the nine profiles ------------------------------------------
           rot[octave] = [ [ampXdeg, freqHz], [ampY, freq], [ampZ, freq] ]
           null = the preset has no channel on that axis for that octave.
           `lens` selects the focal length used for the screen projection.

           The optical truth in this table: wide-angle carries 12 deg on X
           where telephoto carries 4 deg, because a long lens magnifies
           angular jitter - amplitude scales inversely with focal length.
           Keep the 3x ratio; it is the whole reason there are lens variants.
        ------------------------------------------------------------------ */
        var CS_PROFILES = {
          "handheld-normal-mild": {
            lens: "normal",
            rot: [
              [[7, 0.15], [5, 0.1], null],
              [[4, 0.8], [2, 0.75], null],
              [[1, 1.2], [0.8, 1.5], null],
            ],
          },
          "handheld-normal-strong": {
            lens: "normal",
            rot: [
              [[10, 0.4], [10, 0.06], null],
              [[5, 1.44], [3, 0.73], null],
              [[3, 2.49], [1, 2.0], null],
            ],
          },
          "handheld-normal-extreme": {
            lens: "normal",
            rot: [
              [[15, 0.2], [7, 0.25], null],
              [[5, 0.9], [3, 1.0], null],
              [[2, 2.0], null, null],
            ],
          },
          "handheld-wideangle-mild": {
            lens: "wide",
            rot: [
              [[12, 0.15], [5, 0.1], null],
              [[5, 0.6], [4, 0.45], null],
              [[1, 1.5], [1, 1.2], null],
            ],
          },
          "handheld-wideangle-strong": {
            lens: "wide",
            rot: [
              [[17.46, 0.5], [5, 0.25], null],
              [
                [12.47, 0.94],
                [4, 0.5],
                [1, 0.4],
              ],
              [[4, 1.2], [2, 1.3], null],
            ],
          },
          "handheld-tele-mild": {
            lens: "tele",
            rot: [
              [[4, 0.2], [2, 0.15], null],
              [[2, 0.4], [2, 0.5], null],
              [[1, 0.7], [1, 0.6], null],
            ],
          },
          "handheld-tele-strong": {
            lens: "tele",
            rot: [
              [
                [6.19, 0.39],
                [4, 0.15],
                [1, 0.1],
              ],
              [[1.84, 1.75], [0.5, 0.9], null],
              [[2.3, 2.0], [0.5, 1.4], null],
            ],
          },
          /* 6D Shake also carries POSITION channels (Unity world units, not
             degrees). Every position channel is a "constant" (cosine) channel
             except octave-2 Y, which is noise - that asymmetry is in the
             measured data and is kept. */
          "rig-6d-shake": {
            lens: "normal",
            rot: [
              [
                [0.09, 5.83],
                [0.059, 1.8],
                [0.017, 2.38],
              ],
              [
                [0.14, 9.17],
                [0.041, 11.35],
                [0.009, 10.52],
              ],
              [
                [0.15, 57.17],
                [0.048, 54.17],
                [0.016, 63.76],
              ],
            ],
            pos: [
              [
                [0.011, 3.2, 1],
                [0.059, 1.9, 1],
                [0.021, 3.33, 1],
              ],
              [
                [0.009, 7.7, 1],
                [0.04, 9.1, 0],
                [0.009, 9.22, 1],
              ],
              [
                [0.002, 51.51, 1],
                [0.05, 55.54, 1],
                [0.017, 58.55, 1],
              ],
            ],
          },
          "rig-6d-wobble": {
            lens: "normal",
            rot: [
              [
                [0.987, 5.2],
                [1.34, 5.39],
                [2, 2.23],
              ],
              [
                [0.73, 9.17],
                [0.86, 11.35],
                [0.51, 8.31],
              ],
              [
                [0.78, 13.52],
                [0.55, 27.66],
                [0.28, 18.91],
              ],
            ],
          },
        };

        /* Lens -> pinhole projection distance, in pixels.

           Two constraints, and they have to be satisfied together:
           1) SCALE. These amplitudes were authored against a camera with a
              60 degree VERTICAL field of view, so the "normal" lens must
              reproduce that framing or every profile comes out roughly twice
              as violent as intended: D_normal = (H/2) / tan(30deg).
           2) RATIO. 28 / 50 / 85mm are the standard wide / normal / tele
              primes; D scales with focal length, so wide:tele is 1:3.04 -
              the exact reciprocal of the 12deg:4deg amplitude ratio in the
              profile table. That reciprocal is why all seven handheld presets
              land within ~15% of the same on-screen displacement while still
              looking like completely different lenses. */
        var CS_LENS_MM = { wide: 28, normal: 50, tele: 85 };
        var CS_REF_VFOV_DEG = 60;

        /* Unity position channels are world units with no pixel equivalent.
           240 px/unit is AUTHORED (it puts 6D Shake's buzz at a few pixels,
           which is what an engine-vibration preset should look like). It is
           the one number here that is not measured. */
        var CS_UNIT_PX = 240;

        /* Tilting the content plate is a stand-in for rotating the camera, and
           it degenerates. The plate is a finite rectangle sitting AT the
           projection distance, so tipping it drives its far corner backwards
           by (half-diagonal * sin tilt); once that approaches D the corner
           crosses the eye plane, the projection blows up, and NO amount of
           overscan covers the frame - increasing the scale only pushes the
           corner further behind the eye. It bites first on wide lenses, where
           D is small and the plate is optically enormous.

           So the tilt ceiling is derived, not picked: allow the corner to sink
           at most a quarter of the way to the eye. 28mm gets ~6.8 deg, 50mm
           ~12.3 deg, 85mm ~21.2 deg - wide lenses keystone least, which is
           also what they look like. The FRAMING swing, which is what the
           measured degrees actually encode, is never clamped: the shot still
           moves by the full authored amount and only the world's keystone
           stops growing. */
        var CS_TILT_DEPTH_BUDGET = 0.25;

        /* ---- deterministic 1-D value noise (original implementation) ------
           Integer hash -> [0,1), smootherstep interpolation between lattice
           points. Pure function of (x, seed): no state, no Math.random. */
        function csHash(i, seed) {
          var h = Math.imul(i | 0, 374761393) + Math.imul(seed | 0, 668265263);
          h = (h ^ (h >>> 13)) >>> 0;
          h = Math.imul(h, 1274126177) >>> 0;
          return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
        }
        function csNoise(x, seed) {
          var i = Math.floor(x);
          var f = x - i;
          var u = f * f * f * (f * (f * 6 - 15) + 10);
          return csHash(i, seed) * (1 - u) + csHash(i + 1, seed) * u;
        }

        /* One channel of one octave. `constant` picks the cosine form.
           Each channel gets its own seed AND its own time offset: sharing
           offsets correlates the axes and the shake collapses into a diagonal
           line, which is the classic tell of fake handheld. */
        function csChannel(amp, freq, t, seed, constant) {
          var u = freq * t + seed * 7.13;
          if (constant) return Math.cos(u * 2 * Math.PI) * amp * 0.5;
          return (csNoise(u, seed) - 0.5) * amp;
        }

        function csSample(profile, t, intensity, freqScale) {
          var rot = [0, 0, 0];
          var pos = [0, 0, 0];
          var o, a, ch;
          for (o = 0; o < profile.rot.length; o++) {
            for (a = 0; a < 3; a++) {
              ch = profile.rot[o][a];
              if (!ch) continue;
              rot[a] += csChannel(ch[0] * intensity, ch[1] * freqScale, t, o * 3 + a, 0);
            }
          }
          if (profile.pos) {
            for (o = 0; o < profile.pos.length; o++) {
              for (a = 0; a < 3; a++) {
                ch = profile.pos[o][a];
                if (!ch) continue;
                pos[a] += csChannel(ch[0] * intensity, ch[1] * freqScale, t, 32 + o * 3 + a, ch[2]);
              }
            }
          }
          return { pitch: rot[0], yaw: rot[1], roll: rot[2], px: pos[0], py: pos[1], pz: pos[2] };
        }