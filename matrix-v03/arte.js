const C = document.querySelector("#praca").getContext("2d", { alpha: false }),
  { sin, cos, min, max, abs, PI } = Math,
  K = "#14152d",
  W = "#fff3d8",
  G = "#ffca40",
  R = "#ff493c",
  M = "#41f4c9",
  flags = {};
for (const a of Object.values(cast))
  if (a.flag && !flags[a.flag]) {
    let f = (flags[a.flag] = new Image());
    f.src = "assets/" + a.flag + ".svg";
    f.onload = () => {
      let dst = document.createElement("canvas");
      dst.width = dst.naturalWidth = 320;
      dst.height = 210;
      dst.getContext("2d").drawImage(f, 0, 0, 320, 210);
      dst.decode = () => Promise.resolve();
      flags[a.flag] = dst;
    };
  }
let t = 0,
  A,
  L,
  u,
  v,
  i,
  s,
  cam,
  queue = [];
const sat = (x) => max(0, min(1, x)),
  ease = (x) => 1 - (1 - sat(x)) ** 3,
  rnd = (n) => abs(sin(n * 125.372) * 234.6) % 1;
function group(x, y, z, fn, r = 0) {
  C.save();
  C.translate(x, y);
  C.rotate(r);
  C.scale(z, z);
  fn();
  C.restore();
}
function paint(p, c, w = 0, b = K) {
  if (c) {
    C.fillStyle = c;
    C.fill(p);
  }
  if (w) {
    C.lineWidth = w;
    C.strokeStyle = b;
    C.stroke(p);
  }
}
function box(x, y, w, h, c, r = 0, l = 0) {
  let p = new Path2D();
  p.roundRect(x, y, w, h, r);
  paint(p, c, l);
}
function dot(x, y, r, c, h = r, l = 0, b = K) {
  let p = new Path2D();
  p.ellipse(x, y, r, h, 0, 0, 7);
  paint(p, c, l, b);
}
function path(d, c, w = 0, b = K) {
  paint(new Path2D(d), c, w, b);
}
function line(a, c, w = 0) {
  let p = new Path2D();
  for (let j = 0; j < a.length; j += 2) p.lineTo(a[j], a[j + 1]);
  if (w) paint(p, null, w, c);
  else {
    p.closePath();
    paint(p, c);
  }
}
function grad(x, y, X, Y, ...cs) {
  let g = C.createLinearGradient(x, y, X, Y);
  cs.forEach((c, j) => g.addColorStop(j / (cs.length - 1), c));
  return g;
}
function glow(x, y, r, c) {
  let g = C.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, c);
  g.addColorStop(1, c.slice(0, 7) + "00");
  C.fillStyle = g;
  C.fillRect(x - r, y - r, r * 2, r * 2);
}
function txt(str, x, y, n, c = W, w = 1030, f = "Anton") {
  C.font = n + "px " + f;
  C.fillStyle = c;
  C.textAlign = "center";
  C.textBaseline = "middle";
  C.fillText(str, x, y, w);
}
function flag(id, x, y, w) {
  let f = flags[id];
  if (!f?.naturalWidth) return;
  for (let j = 0; j < w; j += 3) {
    let p = j / w,
      a = p * 6 - t * 5,
      Y = y + w * 0.05 * sin(a);
    C.drawImage(
      f,
      p * f.width,
      0,
      (3 * f.width) / w,
      f.height,
      x + j,
      Y,
      3.3,
      w * 0.65,
    );
    C.fillStyle = `rgba(15,12,37,${0.11 + 0.11 * cos(a)})`;
    C.fillRect(x + j, Y, 3.3, w * 0.65);
  }
}
function card(id, x, y = 583, z = 1) {
  let a = cast[id];
  if (!a) throw Error(id);
  group(
    x,
    y,
    z,
    () => {
      line([-146, -38, 155, -38, 132, 40, -160, 40], K);
      line([-148, -42, -132, -42, -155, 36, -171, 36], a.coat);
      txt(a.displayName, -46, -2, 43, W, 165, "Punch");
      txt(a.code, 72, -2, 24, G, 54);
      flag(a.flag, 102, -16, 45);
    },
    -0.035,
  );
}
function heart(x, y, z, c = R) {
  group(x, y, z, () =>
    path(
      "M0 27 Q-40 -4 -22 -17 Q-8 -26 0 -10 Q15 -33 28 -14 Q38 1 0 27Z",
      c,
      2,
    ),
  );
}
function actor(id, x, y, z, face = 1, mood = "", walk = 0, angle = 0) {
  let a = cast[id],
    { hair: h, coat: c, ink: b, j } = a,
    skin = ["#ffdbb3", "#ec9b6e", "#ac5d47"][a.skin],
    p = t * 3.7 + j * 3.35,
    step = sin(2.7 * p) * walk,
    talk = A.actor === id ? A.lip[Math.floor(L * 30)] || 0 : 0,
    angry = mood === "mad",
    shock = mood === "shock",
    happy = mood === "laugh",
    fluffy = ["puff", "curl"].includes(h),
    long = ["tail", "long", "bob", "puff"].includes(h);
  group(
    x,
    y,
    z,
    () => {
      C.scale(face, 1);
      let waist = -143 - abs(step) * 5;
      for (let d of [-1, 1]) {
        let k = 18 * d + step * d * 19,
          X = d * 23 + step * d * 36,
          Y = -10 - 15 * max(0, d * walk * cos(p * 2.7)),
          pants = d < 0 ? "#252238" : ["#36395b", "#384464", "#372d46"][j % 3];
        line([d * 16, waist, k, -76, X, Y], K, 32);
        line([d * 16, waist, k, -76, X, Y], pants, 25);
        line([X - 8, Y - 10, X + 8, Y - 10], c, 4);
        group(X, Y, 1, () => {
          path("M-14 -5 Q-1 -9 11 -5 L25 1 Q30 10 20 10 H-14Z", W, 3);
          line([-11, 5, 22, 5], K, 3);
        });
      }
      group(
        0,
        waist + sin(p) * 1.5,
        1,
        () => {
          C.scale([1, 0.93, 1.07, 1.01][j % 4], 1);
          if (long) {
            dot(-14, -98, 40, b, h === "bob" ? 45 : 68, 4);
            if (h === "tail" || h === "puff") dot(-39, -137, 27, b, 38, 4);
          }
          function arm(d) {
            let wave = mood === "wave" || happy,
              raise =
                d === 1
                  ? wave
                    ? 1
                    : shock
                      ? 0.8
                      : mood === "point"
                        ? 0.59
                        : talk
                          ? 0.38 + 0.15 * sin(p * 1.45)
                          : 0.06
                  : shock
                    ? 0.66
                    : 0,
              el = [d * (49 + raise * 18), -57 - raise * 15],
              X = d * (47 + raise * 38) + walk * step * 20 * d,
              Y = -3 - raise * 122 + sin(p + d) * 5;
            if (angry) {
              X = -d * 17;
              Y = -75;
            }
            if (mood === "point" && d > 0) {
              X = 112;
              Y = -83 + sin(p) * 5;
            }
            let pts = [d * 32, -103, ...el, X, Y];
            line(pts, K, 27);
            line(pts, c, 20);
            line([...el, X, Y], skin, 15);
            group(X, Y, 1, () => {
              dot(0, 0, 11, skin, 13, 3);
              dot(-7, -5, 5, skin, 6);
              if (mood === "point" && d > 0) {
                line([3, -4, 22, -6], K, 10);
                line([3, -4, 22, -6], skin, 5);
              }
              if (wave)
                for (let n = -1; n <= 1; n++)
                  line([n * 5, -4, n * 7, -17], skin, 5);
            });
          }
          if (!angry) arm(-1);
          path(
            long
              ? "M-36 -107 Q-5 -127 34 -109 L29 -51 L43 4 Q0 16 -43 4 L-30 -50Z"
              : "M-41 -104 Q0 -131 39 -105 L43 3 Q-1 16 -43 3Z",
            c,
            4,
          );
          path("M-39 -100 L-17 -50 L-25 -14 L36 3 L-39 4Z", "#21183839");
          path("M-21 -114 Q0 -86 23 -112 L0 -80Z", W, 3);
          if (j % 3 === 1) {
            line([-32, -67, 31, -67], W, 10);
            line([-32, -54, 31, -54], K, 5);
          } else if (j % 3 === 2) {
            path("M-18 -111 L-9 6 L15 6 L19 -111 L0 -91Z", K);
            line([18, -72, 31, -72], W, 4);
          } else {
            txt(
              id === "joao" ? "22" : id === "tavin" ? "?" : a.displayName[0],
              0,
              -47,
              35,
              W,
              46,
              "Punch",
            );
            line([-33, -9, 32, -9], K, 5);
          }
          if (angry) arm(-1);
          arm(1);
          let neck = id === "nico" ? 22 : 0;
          box(-12, -148 - neck, 25, 43 + neck, skin, 8, 3);
          if (neck) path("M4 -141 L24 -130 L10 -118", skin, 3);
          group(
            3 + 4 * sin(p * 0.52),
            -151 - neck + 2 * sin(p) + talk * 3,
            1,
            () => {
              C.scale(1 + ((j % 5) - 2) * 0.038, 1);
              dot(-30, 4, 8, skin, 10, 3);
              path(
                "M-30 -19 Q-17 -45 16 -31 Q36 -27 32 2 Q36 28 14 35 Q-8 40 -25 19Z",
                skin,
                3.7,
              );
              path("M-28 -15 Q-14 17 6 32 Q-14 31 -26 12Z", "#70234242");
              if (id === "elias" || id === "mineiro" || mood === "beard")
                path(
                  "M-26 2 Q-9 23 5 17 Q19 13 32 14 Q25 43 5 39 Q-22 37 -26 2Z",
                  mood === "beard" ? "#ddd4cd" : b,
                  2,
                );
              path(
                h === "quiff" || h === "wave"
                  ? "M-29 4 Q-50 -37 -19 -39 L-27 -50 Q-8 -42 3 -49 Q34 -60 38 -31 Q33 -12 4 -19 L-18 -14 L-22 2Z"
                  : "M-29 6 Q-49 -23 -23 -36 Q14 -61 37 -22 L37 -13 L17 -20 L8 -12 L1 -19 L-20 -13 L-22 3Z",
                b,
                3,
              );
              if (fluffy)
                for (let n = 0; n < 8; n++)
                  dot(
                    -30 + 9 * n,
                    -24 - 11 * sin(n * 0.48),
                    13 + 3 * sin(n),
                    b,
                    15,
                  );
              if (h === "cap") {
                path(
                  "M-36 -13 Q-39 -49 -5 -47 Q27 -47 30 -20 L54 -14 Q62 -6 46 -8 L-35 -8Z",
                  c,
                  4,
                );
                txt(a.code.slice(-2) || "M", 0, -26, 21, W, 35, "Punch");
              }
              if (h === "beanie") {
                dot(-4, -27, 36, c, 27, 3);
                box(-41, -26, 77, 16, c, 6, 3);
                box(1, -24, 17, 11, W);
              }
              if (long) {
                dot(-31, 14, 4, G, 8, 1);
                line([-29, -30, -21, -23], c, 5);
              }
              for (let d of [-1, 1]) {
                let X = 6 + 13 * d,
                  H =
                    abs(sin(p * 0.58)) < 0.079 || happy
                      ? 1
                      : shock
                        ? 13
                        : angry
                          ? 5
                          : 8 + (j % 3);
                if (mood === "love") heart(X, 2, 0.37);
                else {
                  dot(X, 3, 10, W, H, 2);
                  if (H > 2) {
                    dot(X + 3, 4, 4, K, H * 0.72);
                    dot(X + 4, 1, 1.5, W);
                  }
                  line(
                    [
                      X - 8 * d,
                      -H - 2 + (angry ? 5 : 0),
                      X + 8 * d,
                      -H - 4 - (angry ? 4 : 0),
                    ],
                    K,
                    3.2,
                  );
                }
                if ([1, 5, 9, 17, 20, 26].includes(j))
                  box(X - 12, -7, 24, 21, "#5ee0ff20", 7, 2.5);
              }
              line([8, 8, 12, 12, 7, 13], "#873f43", 1.6);
              if (talk > 0.08 || happy || shock) {
                let H = happy ? 8 : talk * 6 + 2;
                dot(8, 22, shock ? 6 : 10, "#521f37", H, 2);
                dot(8, 22 + H * 0.56, 4, "#ff8276", H * 0.29);
              } else
                path(
                  angry ? "M0 24 Q10 18 18 23" : "M-2 19 Q9 28 19 17",
                  null,
                  2.6,
                  id === "elias" || id === "mineiro" ? W : K,
                );
            },
            (happy ? -0.19 : shock ? -0.14 : angry ? 0.1 : 0) +
              0.055 * sin(p * 0.81) +
              0.05 * talk,
          );
        },
        0.025 * sin(p) + step * 0.05,
      );
    },
    angle,
  );
}
// Projeção perspectiva no espaço da praça. Unidades em metros, eixo Z positivo ao fundo.
function proj(x, y, z) {
  let [X, D, a, H, Y] = cam,
    dx = x - X,
    d = D + z * cos(a) + dx * sin(a),
    f = 946 / max(0.12, d);
  return [
    640 + f * (dx * cos(a) - z * sin(a)),
    360 + (946 * (Y - H)) / D + f * (H - y),
    f,
    d,
  ];
}
function face3(pts, c) {
  let q = pts.map((p) => proj(...p));
  if (
    q.every((p) => p[3] < 0.2) ||
    q.every((p) => p[0] < 0) ||
    q.every((p) => p[0] > 1280)
  )
    return;
  line(
    q.flatMap((p) => p.slice(0, 2)),
    c,
  );
}
function cube(x, y, z, w, h, d, c, rot = 0) {
  let corners = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([a, b]) => [
      x + ((a * w) / 2) * cos(rot) - ((b * d) / 2) * sin(rot),
      y,
      z + ((a * w) / 2) * sin(rot) + ((b * d) / 2) * cos(rot),
    ]),
    top = corners.map(([X, Y, Z]) => [X, Y + h, Z]);
  corners.forEach((p, n) => {
    let k = (n + 1) % 4;
    if (proj(...p)[0] < proj(...corners[k])[0]) {
      let f = [p, corners[k], top[k], top[n]];
      face3(f, c);
      if (n) face3(f, n === 1 ? "#13143376" : "#10152d42");
    }
  });
  if (cam[3] > y + h) {
    face3(top, c);
    face3(top, "#fff6d345");
  }
}
function plane(x, y, z, fn) {
  let [X, Y, f, d] = proj(x, y, z);
  if (d > 0.15) group(X, Y, f / 178, fn);
}
function human(id, x, z = 0, dir = 1, m = "", walk = 0, Y = 0, r = 0) {
  let [X, B, f, d] = proj(x, Y, z);
  if (d < 0.2) return;
  queue.push([
    d,
    () => {
      let [, floor] = proj(x, 0, z);
      dot(X + f * 0.07, floor, f * 0.35, "#24173550", f * 0.054);
      dot(X, floor, f * 0.2, "#14112650", f * 0.034);
      actor(id, X, B, f / 178, dir, m, walk, r);
    },
  ]);
}
function flush() {
  queue.sort((a, b) => b[0] - a[0]).forEach((o) => o[1]());
  queue = [];
}
function stage(
  type = "rua",
  D = 3.25,
  X = 0,
  Y = 0.97,
  a = 0.12 * sin(t * 0.69),
  H = 1.3,
) {
  cam = [X, D, a, H, Y];
  let inside = [
      "arquivo",
      "museu",
      "sala",
      "quarto",
      "vitral",
      "novela",
    ].includes(type),
    warm = type === "novela" || s >= 21,
    hi = type === "vitral" ? G : inside ? "#eb974d" : warm ? "#ff935a" : M,
    horizon = proj(0, 0, 1e6)[1];
  box(
    -60,
    -60,
    1400,
    860,
    grad(
      0,
      0,
      0,
      720,
      ...(inside
        ? ["#121326", "#403252", "#eb8a63"]
        : warm
          ? ["#65427d", "#ff8e74", "#ffdc89"]
          : ["#348acd", "#93e4eb", "#ffdf94"]),
    ),
  );
  glow(980 + 300 * a, 180, 360, inside ? "#ffb65c66" : "#ffedbcbb");
  if (!inside) {
    dot(980 + 300 * a, 180, 73, "#fff5c7");
    for (let n = -10; n <= 10; n++) {
      let x = n * 2.6,
        h = 2 + 9 * rnd(n + 38);
      cube(x, 0, 16, 2.56, h, 2, "#7293ae");
      for (let j = 1; j < h; j++) cube(x, j, 14.94, 2, 0.2, 0.1, "#9cbbc7");
    }
  }
  box(
    -50,
    max(-50, horizon),
    1380,
    900,
    grad(
      0,
      290,
      0,
      720,
      inside ? "#764858" : "#aac1c0",
      inside ? "#291e35" : "#f9d7a0",
    ),
  );
  for (let n = -15; n <= 15; n++) {
    let p = proj(n, 0, 16),
      q = proj(n, 0, -D - 0.5);
    line([p[0], p[1], q[0], q[1]], "#39254533", 1.7);
  }
  for (let z = 12; z > -3; z -= 0.84) {
    let p = proj(-14, 0, z),
      q = proj(14, 0, z);
    if (abs(p[1] - q[1]) < 2000) line([p[0], p[1], q[0], q[1]], "#3b305630", 2);
  }
  if (inside) {
    for (let n = -5; n <= 5; n++) {
      let x = n * 1.76;
      cube(x, 0, 4, 1.77, 6, 0.4, n % 2 ? "#29263e" : "#33304a");
      cube(x - 0.83, 0, 3.67, 0.13, 6, 0.25, "#614152");
      cube(x, 0.15, 3.68, 1.8, 0.18, 0.3, hi);
      if (type === "museu") {
        for (let j = 0; j < 6; j++) {
          for (let k = 0; k < 9; k++)
            cube(
              x - 0.65 + k * 0.16,
              0.37 + j * 0.53,
              3.49,
              0.142,
              0.32 + rnd(k + j) * 0.19,
              0.27,
              ["#bb5245", "#33938e", "#925763", "#d18b49"][(j + k) % 4],
            );
          cube(x, 0.3 + j * 0.53, 3.44, 1.63, 0.07, 0.5, "#c08355");
        }
      } else
        plane(x, 0.42, 3.6, () => {
          box(-116, -535, 232, 535, K, 70);
          box(
            -103,
            -523,
            206,
            510,
            grad(
              0,
              -530,
              0,
              0,
              type === "vitral" ? "#f24954" : "#265279",
              type === "novela" ? "#f34a63" : "#edb379",
            ),
            70,
          );
          for (let j = -2; j <= 2; j++) line([j * 37, -468, j * 37, -13], K, 7);
          for (let j = -1; j >= -5; j--)
            line([-104, j * 76, 103, j * 76], K, 7);
          if (type === "vitral")
            for (let j = 0; j < 5; j++)
              line(
                [
                  0,
                  -485 + j * 93,
                  48,
                  -433 + j * 93,
                  0,
                  -390 + j * 93,
                  -48,
                  -433 + j * 93,
                ],
                j % 2 ? G : "#82e7ee",
              );
        });
    }
    if (type === "arquivo") {
      cube(0, 0.68, 3, 4.25, 2.11, 0.3, K);
      plane(0, 1.73, 2.83, () => {
        box(-360, -170, 720, 340, "#ae754d");
        for (let n = 0; n < 9; n++) {
          let X = -276 + (n % 5) * 137,
            Y = n < 5 ? -81 : 72;
          group(
            X,
            Y,
            1,
            () => {
              box(-44, -56, 88, 112, W);
              box(-35, -45, 70, 57, "#34324a");
              dot(0, -22, 14, G);
              for (let k = 0; k < 3; k++) box(-30, 21 + k * 9, 59, 4, K);
            },
            sin(n) * 0.17,
          );
          line([X, Y - 43, sin(n) * 187, cos(n) * 108], R, 4);
          dot(X, Y - 43, 6, R);
        }
      });
    }
  } else {
    let shift =
      type === "cine" ? -4 : type === "arena" ? 4 : type === "loja" ? 8 : 0;
    for (let j = -4; j <= 4; j++) {
      let x = j * 4 + shift,
        h = j === 0 ? 8 : 3.4 + rnd(j + 7) * 2,
        col = [
          "#29878c",
          "#d8634c",
          "#855687",
          "#21658a",
          "#425683",
          "#c14358",
          "#35867e",
          "#d77d41",
          "#71619c",
        ][j + 4];
      cube(x, 0, 6, 3.9, h, 2, col);
      cube(x, h, 6, 4, 0.19, 2.24, K);
      cube(x, h + 0.2, 6, 4, 0.12, 2.1, W);
      for (let k = 3.36; k < h - 0.2; k += 0.68) {
        cube(x, k, 4.92, 3.64, 0.49, 0.14, "#223154");
        for (let q = -2; q <= 2; q++)
          cube(
            x + 0.69 * q,
            k + 0.1,
            4.81,
            0.55,
            0.32,
            0.08,
            (q + j) % 3 ? hi : W,
          );
      }
      for (let q = -1; q <= 1; q++) {
        cube(x + q * 1.14, 0, 4.88, 1.03, 2.14, 0.23, K);
        cube(
          x + q * 1.14,
          0.13,
          4.73,
          0.86,
          1.91,
          0.1,
          grad(0, 230, 0, 470, "#263153", "#52758a"),
        );
        cube(x + q * 1.14, 0.14, 4.64, 0.044, 1.96, 0.1, W);
      }
      cube(x, 2.2, 4.65, 3.9, 0.78, 0.45, K);
      cube(x, 2.15, 4.36, 4, 0.07, 0.8, hi);
      plane(x, 2.59, 4.37, () =>
        txt(
          [
            "QC",
            "ARQUIVO",
            "UIU",
            "ARENA",
            "AKAME",
            "LIZY MOVE",
            "MUSEU",
            "BAZAR",
            "QC",
          ][j + 4],
          0,
          0,
          85,
          j === 0 ? M : W,
          570,
        ),
      );
      for (let n = -5; n <= 5; n++)
        cube(x + n * 0.34, 1.97, 4.19, 0.34, 0.19, 0.66, n % 2 ? col : W);
    }
    for (let j = -3; j <= 3; j++) {
      let x = 2.16 + j * 3.9;
      cube(x, 0, 3.2, 0.8, 0.46, 0.88, "#ba6344");
      cube(x, 0.45, 3.2, 0.19, 1.35, 0.19, "#674054");
      plane(x, 1.68, 3.2, () => {
        dot(0, -31, 113, "#195562", 131);
        dot(-35, -83, 89, "#217d6c", 93);
        dot(-55, -105, 53, "#52ac6c", 61);
      });
    }
    for (let j = 0; j < 11; j++) {
      let X = ((t * (0.23 + (j % 3) * 0.07) + j * 2.1) % 14) - 7;
      if (j % 2) X = -X;
      plane(X, 0, 1.8 + (j % 3) * 0.38, () => {
        dot(0, 0, 44, "#32245344", 8);
        for (let d of [-1, 1])
          line([d * 10, -104, d * 19 + sin(t * 6 + j) * d * 18, -6], K, 20);
        box(-32, -196, 64, 110, ["#384b71", "#4f7582", "#995877"][j % 3], 19);
        dot(0, -215, 30, K, 36);
        line([-28, -174, -36, -132, 12, -143], K, 12);
      });
    }
  }
  box(
    -60,
    -50,
    1400,
    870,
    grad(0, 0, 0, 760, "#12163138", "#1a142721", "#16153847"),
  );
}
