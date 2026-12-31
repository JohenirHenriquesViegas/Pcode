flags.nico = new Image();
flags.nico.src = "assets/nico.webp";
const moment = (id) => film.cuts.find((a) => a.i === id).t,
  sec = (id) => t - moment(id),
  E = (a = 0, d = 0.45) => ease((L - a) / d),
  J = "joao",
  F = "elias",
  duo = [J, F];
function tag(text, x = 640, y = 90, n = 39, col = G, fg = K) {
  C.font = n + "px Punch";
  let w = min(1030, C.measureText(text).width + 50);
  group(
    x,
    y,
    1,
    () => {
      line(
        [
          -w / 2,
          -n * 0.78,
          w / 2 + 14,
          -n * 0.78,
          w / 2,
          n * 0.78,
          -w / 2 - 14,
          n * 0.78,
        ],
        col,
      );
      txt(text, 0, 0, n, fg, w - 27, "Punch");
    },
    -0.022,
  );
}
function say(text, x = 640, y = 105, n = 40) {
  C.font = n + "px Plex";
  let w = min(1030, C.measureText(text).width + 65);
  box(x - w / 2, y - n, w, n * 2, W, 22, 5);
  line([x - 50, y + n - 5, x - 76, y + n + 30, x + 9, y + n - 5], W);
  txt(text, x, y, n, K, w - 30, "Plex");
}
function big(str, x = 640, y = 360, n = 112, c = W, w = 1010) {
  txt(str, x + 5, y + 9, n, K, w);
  txt(str, x, y, n, c, w);
}
function space(col = "#174967") {
  box(-60, -60, 1400, 840, K);
  glow(620, 350, 890, col);
  for (let n = 0; n < 150; n++)
    dot(
      ((rnd(n) * 1380 + t * 4) % 1380) - 50,
      rnd(n + 47) * 740,
      0.5 + rnd(n * 3) * 1.6,
      "#fff7d966",
    );
}
function show(
  ids,
  type = "rua",
  D = 3.45,
  X = 0,
  Y = 1,
  m = [],
  cards = false,
  a,
) {
  stage(type, D, X, Y, a);
  let list = ids.map((id, n) => {
    let x = (n - (ids.length - 1) / 2) * (ids.length === 3 ? 1.19 : 1.42);
    human(id, x, 0, n === ids.length - 1 && n ? -1 : 1, m[n]);
    return proj(x, 0, 0)[0];
  });
  flush();
  if (cards)
    ids.forEach((id, n) => card(id, max(186, min(1094, list[n])), 594, 0.94));
}
function close(id, m = "", type = "rua", X = 0) {
  stage(type, 1.16 - 0.16 * E(), X, 1.51, 0.085 * sin(t));
  human(id, 0, 0, 1, m);
  flush();
}
function bot(x, y, z = 1) {
  group(
    x,
    y + sin(t * 5) * 9,
    z,
    () => {
      dot(0, 0, 88, "#222042", 70, 6, W);
      box(-70, -41, 140, 77, K, 31, 4);
      for (let d of [-1, 1])
        dot(d * 30, -4, 11, M, abs(sin(t * 3)) < 0.12 ? 2 : 20);
      line([0, -68, 0, -100], W, 7);
      dot(0, -100, 10, G);
      txt("AKAME", 0, 54, 21, W);
    },
    0.09 * sin(t * 3),
  );
}
function gate(x, y, z = 1) {
  group(x, y, z, () => {
    glow(0, 0, 405, "#27ffc795");
    for (let k = 0; k < 8; k++) {
      let a = ((t * 1.6 + k) % 8) / 8;
      C.globalAlpha = 1 - a;
      box(
        -103 - a * 125,
        -151 - a * 150,
        206 + a * 250,
        302 + a * 300,
        null,
        42,
        8,
        M,
      );
    }
    C.globalAlpha = 1;
    box(-114, -180, 228, 360, K, 26, 9, M);
    txt("M", 0, -15, 180, M);
    txt("ENTRAR", 0, 115, 31, W);
  });
}
const states = Object.entries(br).map(([id, areas]) => {
  let p = new Path2D();
  for (let a of areas) {
    a.forEach(([x, y], k) =>
      p[k ? "lineTo" : "moveTo"]((x + 54) * 15, (-y - 14) * 15),
    );
    p.closePath();
  }
  return [id, p];
});
function map(x, y, z, tm) {
  group(
    x,
    y,
    z,
    () => {
      for (let k = -6; k <= 6; k++) {
        line([k * 80, -460, k * 80, 460], "#a0eaff27", 1);
        line([-510, k * 80, 510, k * 80], "#a0eaff27", 1);
      }
      for (let layer of [12, 6, 0])
        states.forEach(([id, p], n) =>
          group(0, layer - 22 * sin(PI * sat((tm - n * 0.044) / 0.44)), 1, () =>
            paint(
              p,
              layer
                ? "#135577"
                : id === "DF" || (id === "AC" && s === 5)
                  ? G
                  : ["#1ec5ae", "#4de9b2", "#80ebce", "#55c7bf"][n % 4],
              1.6,
              "#15405b",
            ),
          ),
        );
      if (tm > 1.93) {
        dot(92, 27, 17, G, 17, 4);
        dot(92, 27, 6, K);
      }
      for (let n = 0; n < 22; n++) {
        let k = ease((tm - 3.35 - n * 0.115) * 3);
        if (!k) continue;
        let a = (rnd(n + 2) - 0.5) * 330,
          b = (rnd(n + 18) - 0.5) * 244 + 5,
          q = ease((tm - 8.6) * 1.45);
        a *= 1 - q;
        b *= 1 - q;
        line([a, b, a * (1 - k), b * (1 - k)], K, 2);
        dot(a, b, 10 * k, K, 10 * k, 2, W);
        dot(a, b, 5 * k, G);
      }
    },
    -0.025 * sin(t),
  );
}
function atlas() {
  space();
  let z = 1 + 0.72 * ease((t - 1.74) * 3) - 0.7 * ease((t - 3.13) * 2),
    x = 412 + 226 * ease((t - 7.6) / 1.5);
  map(x, 350, z, t);
  if (t < 6.4) {
    let str =
      t < 0.85
        ? "BRASIL"
        : t < 2
          ? "26 ESTADOS"
          : t < 3.4
            ? "DISTRITO FEDERAL"
            : "MILHÕES";
    big(str, 950, 315, 98, W, 470);
    tag(t < 3.4 ? "01   /   BR" : "CONECTADOS", 951, 424, 33);
  } else if (t < 9.4) tag("INFELIZMENTE…", 786, 525, 60, G);
  else {
    let q = ease((t - 9.4) / 0.52);
    glow(640, 360, 460, "#fff6b688");
    group(640, 360, 1.38 - 0.38 * q, () => {
      big("MATRIX", 0, 0, 236);
      tag("BEM-VINDO AO CAOS", 0, 165, 38, M);
    });
  }
}
function portal() {
  if (i === 108 || i === 1010) {
    stage("quarto", 3.5, 0.2);
    human(J, -0.75, 0, 1, "point");
    flush();
    let q = i === 108 ? E(0, 1.1) : 1;
    group(
      640 + 210 * q,
      350,
      5 - 4 * q,
      () => {
        box(-198, -320, 396, 640, K, 49, 8, W);
        txt("MATRIX", 0, -239, 58, M);
        map(0, -54, 0.51, 8);
        txt("300+ INTEGRANTES", 0, 137, 30, W);
        box(-146, 187, 292, 85, M, 17);
        txt("ENTRAR", 0, 229, 42, K);
        if (i === 1010) {
          dot(65, 270 + 250 * (1 - E(1.7)), 43, "#eca173", 76, 5);
          dot(65, 228, 72 * E(2.29), null, 72 * E(2.29), 4, W);
        }
      },
      0.04 * q,
    );
  } else if (i === 129) {
    space();
    gate(640, 360, 1 + u ** 3 * 4);
    actor(J, 640, 550, 1.7 * (1 - u) + 0.05, 1, "shock", 1, -u * 6.2);
  } else {
    let q = sec(113);
    stage(
      "rua",
      2 + 4.4 * ease(q / 3),
      0,
      1.2,
      0.31 - 0.56 * ease(q / 4),
      1.82,
    );
    gate(640, 290, 0.58);
    human(J, 0, 0, 1, "shock", 0, 3 * (1 - ease(q / 0.72)));
    flush();
    if (q > 1) card(J, 640, 573);
    if (i === 1011) tag("UM GRUPO DE WHATSAPP?!");
  }
}
function tower() {
  if (i === 125 || i === 141) {
    let q = sec(125);
    stage(
      "rua",
      4 + 0.55 * cos(q),
      -0.82,
      1.07 + 0.67 * max(0, 1 - q),
      0.25 * cos(q * 0.46),
    );
    human("mateus", -0.95, 0, 1, "point");
    flush();
    line([0, 692, 443, 490, 812, 466, 831, 363], M, 9);
    bot(837, 344, 1.1);
    if (q < 3.6) {
      card("mateus", 433);
      tag("DONO DO MATRIX", 816, 163, 34);
    } else if (q < 8) {
      tag(q < 5 ? "!ABRAÇO" : "AKAME  /  ABRAÇO ENVIADO", 791, 140);
      if (q > 5) heart(640 - 260 * ease((q - 5) / 2), 340, 1.9);
    } else {
      for (let j = 0; j < 20; j++)
        cube(
          0.1 + (j % 5) * 0.39,
          0,
          0.56 - Math.floor(j / 5) * 0.38,
          0.38,
          0.49 * ease((q - 8 - 0.09 * j) * 2),
          0.38,
          j % 2 ? "#56bd60" : "#9ad563",
        );
      tag("SERVIDOR  /  ONLINE");
    }
  } else if (i === 1012) {
    space();
    bot(354, 366, 1.55);
    [
      "BOT      /      ONLINE",
      "SERVIDOR      /      ONLINE",
      "BOM SENSO      /      404",
    ].forEach((str, j) => {
      if (L > j * 1.14) tag(str, 815, 240 + j * 118, 46, j === 2 ? R : M);
    });
  } else if (i === 130) {
    stage("rua", 4, 0, 1.2 + 3.7 * E(0, 2), 0.03);
    human("dash", 0, 0, 1, "", 0, 4);
    flush();
    cube(0, 3.68, 0, 2, 0.34, 1, K);
  } else if (i === 138) {
    close("dash", "", "rua");
    tag("TUDO SOB CONTROLE", 640, 613, 49);
  } else {
    let re = i === 1013;
    stage("rua", 4.4 - 0.45 * u, 0, 1.28, 0.22 * sin(t));
    cube(0.74, 0, 0, 1.35, 0.86, 0.94, "#374166");
    human("dash", 0.74, 0, -1, "", 0, 0.86);
    human(re ? "rebecca" : J, -0.88, 0, 1, re ? "wave" : "shock");
    flush();
    if (i === 134) {
      card("dash", 816, 556);
      tag("ADM", 823, 637, 28);
    }
    if (re) card("rebecca", 429);
    for (let k = 0; k < 8; k++) {
      let y = 620 - ((t * 120 + k * 99) % 602);
      tag("!", 1035 + 55 * sin(t * 3 + k), y, 22, R, W);
    }
  }
}
function cinema() {
  if (i === 1000 || (i === 1150 && L < 3.6)) {
    show(
      ["leo", "gigica"],
      "cine",
      3.5 - 0.41 * u,
      0,
      1,
      ["wave", "laugh"],
      i === 1000,
    );
    heart(640, 245 + 14 * sin(t * 4), 1.8);
    if (i === 1150) tag("LIZY MOVE", 640, 590, 60);
  } else {
    stage("sala", 4.6);
    let q = sec(1150);
    box(206, 66, 868, 426, K, 13, 7, W);
    if (q < 6.5) {
      tag(q < 5 ? "CRIAR SALA  +" : "CONVIDAR AMIGOS", 640, 275, 61, M);
    } else {
      box(231, 89, 818, 364, grad(0, 89, 0, 453, "#6858b3", "#ffad7a"));
      dot(637, 280, 100, G);
      for (let n = 0; n < 4; n++)
        line(
          [
            228 + n * 201,
            453,
            330 + n * 201,
            261 + 45 * sin(n),
            524 + n * 183,
            453,
          ],
          "#333462",
        );
      line([252, 432, 260 + ((q * 108) % 758), 432], M, 7);
      tag("EM SINCRONIA", 640, 133, 29, M);
    }
    for (let k = 0; k < 7; k++)
      box(39 + 173 * k, 488, 161, 290, "#8d253e", 32, 7);
    if (q > 6)
      for (let k = -1; k <= 1; k++)
        actor(
          ["john", "joao", "vini"][k + 1],
          640 + k * (480 - 349 * ease((q - 6) / 3)),
          847,
          1.48,
          k === 1 ? -1 : 1,
          "mad",
          1,
        );
    if (i === 1151) say("Ué. Três pessoas no MEU lugar?", 640, 222);
    if (i === 1152) {
      box(552, 433, 176, 214, R, 17, 5);
      for (let k = 0; k < 27; k++)
        dot(568 + rnd(k) * 142, 430 - 52 * rnd(k + 20), 22, W, 21, 2);
      txt("VIP", 640, 543, 71);
      say("A pipoca entrou antes de mim.", 640, 216);
    }
  }
}
function friends() {
  if (i === 1001) {
    show(["santi", "nathally"], "rua", 3.52, 0, 1, ["", "laugh"], true);
    heart(640, 264, 1.45);
  } else if ([154, 155, 1020].includes(i)) {
    show(["santi", "nathally", "santine"], "rua", 3.7, 0, 0.98, [
      "shock",
      "wave",
      "wave",
    ]);
    if (i !== 1020) card("santine", 957);
    else close(J, "shock");
  } else if (i === 156) {
    space();
    map(665, 324, 1, 2.5);
    flag("AC", 203, 207, 258);
    tag("ACRE   /   068", 331, 461);
    bot(888, 358);
  } else if (i === 149) {
    show(
      ["sol", "julia"],
      "cine",
      3.62 - 0.53 * u,
      0,
      0.99,
      ["wave", "laugh"],
      L < 4,
    );
    if (L > 4) tag("SESSÃO DAS 8H", 640, 592, 53, L < 7 ? M : R);
  } else if ([1030, 1040, 1031, 1041].includes(i)) {
    show(
      ["sol", "julia"],
      "cine",
      2.45,
      0.26 * [1030, 1031].includes(i) * -1,
      1.32,
      [i === 1030 ? "love" : "laugh", i === 1040 ? "love" : "wave"],
    );
    if (i === 1040 || i === 1031)
      group(
        640,
        350 + 680 * E(0.64, 1),
        1,
        () => tag("CENSURADO", 0, 0, 62, K, W),
        L * 0.54,
      );
    if (i === 1041) say("Eu nem falei nada ainda.", 639, 572);
  } else if (i === 1021) {
    close(J, "shock");
    tag("08:00", 640, 606, 64, R, W);
  } else if (i === 1022 || i === 1023) {
    stage("cine", 3.58, -u * 0.52);
    human("sol", 0.32, 0.34, 1, "laugh");
    human("julia", 1.2, 0.34, -1, "laugh");
    human(J, -0.55 - u * 1.47, 0, -1, "shock", 1);
    flush();
    if (i === 1023) tag("PARA TODA A FAMÍLIA", 640, 563, 45);
    if (i === 1023 && u > 0.51) line([418, 600, 876, 531], R, 11);
  } else {
    show([J, "john"], "rua", 3.35, 0, 1, ["shock", "point"], i === 1050);
    if (i === 162) {
      let q = sin(PI * sat((L - 2) / 3));
      tag(
        "FARPA" + (L > 3.5 ? " + JUROS" : ""),
        343 + q * 490,
        112,
        42,
        L > 3.5 ? R : G,
      );
      if (L > 5) close(J, "shock");
    }
  }
}
function tavin() {
  let q = sec(1061),
    ghost = q > 1.08;
  stage(
    "arena",
    i === 176 ? 2.48 : 4.45 - 0.53 * ease((q + 2) / 3),
    0,
    i === 176 ? 1.82 : 1.35,
    0.35 * sin(t * 0.72),
  );
  if (q < 5) {
    for (let d of [-1, 1]) cube(d * 0.34, 0, 0.04, 0.09, 0.48, 0.54, "#673c30");
    cube(0, 0.44, 0.05, 0.84, 0.09, 0.74, "#885346");
    cube(0, 0.53, 0.36, 0.82, 0.74, 0.13, "#b57043");
  } else cube(0.57, 0, 0.21, 1.31, 0.19, 0.65, "#935242", 0.4);
  for (let k = 0; k < 15; k++) {
    let f = q + 1.45 - k * 0.31;
    if (f < 0 || f > 3) continue;
    let X = (f * 2.93 - 4) * (k % 2 ? -1 : 1),
      Z = 0.42 - f * 0.3;
    plane(X, 1 + sin(k) * 0.52 + 0.42 * sin(f * 2), Z, () =>
      group(
        0,
        0,
        1,
        () => {
          line([-87, 3, 0, 0], W, 4);
          path("M-22 -5 L-7 -20 L15 -16 L26 2 L9 17 L-15 14Z", "#84859a", 3);
        },
        f * 5,
      ),
    );
  }
  C.save();
  if (ghost) C.globalAlpha = 0.45;
  human(
    "tavin",
    0,
    0,
    1,
    q < 0 ? "point" : "shock",
    0,
    0.54 + 0.05 * sin(t * 4),
  );
  flush();
  C.restore();
  if (i === 1060) card("tavin", 633, 598);
  if (ghost && i === 1061) tag("ERA RESENHA!", 640, 602, 58, M);
  if (i === 176) tag("PASSIVA DESBLOQUEADA", 640, 597, 50);
}
function desk() {
  box(
    -50,
    -50,
    1380,
    820,
    grad(0, 0, 1280, 720, "#281d2b", "#754537", "#221b2b"),
  );
  for (let k = 0; k < 38; k++)
    line([-20, k * 23, 1300, k * 23 - 57], "#1f102b39", 1 + (k % 4));
  glow(640, 315, 600, "#ffb66358");
}
function slip(label, x, y, z = 1, r = 0, id) {
  group(
    x,
    y,
    z,
    () => {
      box(-123, -149, 272, 338, "#100d2355");
      box(-132, -168, 264, 338, W);
      box(-114, -143, 228, 225, "#283348");
      if (id && id !== "cacau") {
        C.save();
        C.beginPath();
        C.rect(-114, -143, 228, 225);
        C.clip();
        actor(id, 0, 284, 1.22);
        C.restore();
      } else txt(label, 0, -37, 46, G, 209);
      txt(id ? cast[id].displayName : label, 0, 124, 41, K, 235, "Punch");
      dot(0, -153, 11, R, 11, 2);
    },
    r,
  );
}
function topics() {
  if (i === 169) {
    close("tavin", "point", "arena");
    return;
  }
  desk();
  let q = sec(1071);
  for (let k = 0; k < 3; k++) {
    let f = ease((q - [0, 2.5, 4.45][k]) / 0.5);
    if (f)
      slip(
        ["PIZZA", "CACHORRO ORELHA", "OLIVER TREE"][k],
        264 + 373 * k,
        367,
        f,
        0.11 * cos(k * 2),
      );
  }
  if (q > 2.5) {
    C.setLineDash([2500, 2500]);
    C.lineDashOffset = 2500 * (1 - sat((q - 2.5) / 6));
    path(
      "M261 209 Q403 99 638 218 Q820 99 1016 209 C1381 501 993 690 624 590 S-47 378 261 209",
      null,
      8,
      R,
    );
    C.setLineDash([]);
    C.lineDashOffset = 0;
  }
  tag(
    "RECONSTITUIÇÃO  /  " +
      (q < 6 ? "A CONVERSA" : q < 9 ? "−5 MENSAGENS" : "−10 MENSAGENS"),
    640,
    88,
    33,
  );
  if (i === 172) {
    C.globalAlpha = 0.62;
    actor("tavin", 640, 690, 1.75, 1, "wave");
    C.globalAlpha = 1;
    line([233, 390, 1031, 390], R, 8);
  }
}
function rooster(x, y, z, d) {
  group(
    x,
    y,
    z,
    () => {
      C.scale(d, 1);
      for (let k of [-1, 1]) {
        line([18 * k, -42, k * 31, 0, k * 31 + 24, 0], G, 9);
        dot(-68, -95, 25, K, 53);
        dot(-89, -90, 17, "#289a94", 33);
      }
      dot(0, -71, 77, W, 54, 5);
      dot(53, -133, 41, W, 51, 5);
      dot(-13, -78, 45, "#ed9636", 29, 4);
      for (let k = 0; k < 3; k++) dot(29 + k * 18, -175, 11, R, 17, 3);
      line([84, -145, 119, -131, 84, -121], G);
      dot(66, -141, 7, K);
    },
    0.1 * sin(t * 9),
  );
}
function sport() {
  if ([1153, 1080, 1081].includes(i)) {
    stage("arena", 4.4, 0, 1, 0.19 * sin(t));
    cube(0, 0, 0, 3.4, 0.43, 1.7, "#405573");
    if (i === 1153) {
      human("pedrin", 0, 0.7, 1, "wave", 0, 0.46);
      flush();
      for (let d of [-1, 1])
        rooster(
          640 + d * (270 + 60 * sin(t * 4)),
          556 - abs(sin(t * 5)) * 65,
          1.08,
          -d,
        );
      if (L < 3) card("pedrin", 640, 586);
      tag("RINHA DE GALO DIGITAL    1 : 0");
    } else {
      rooster(540, 631, 2.4, 1);
      line([1100, 668, 821, 359], K, 42);
      dot(821, 359, 51, "#677588", 51, 7);
      if (i === 1081) tag("PALAVRAS FORTES.", 640, 105, 53);
    }
  } else {
    let q = sec(1090);
    stage("loja", 3.73, 0, 1.03, 0.04);
    let rot = i === 1093 ? L * 4 : 0;
    cube(0.8, 0, 0.35, 1.18, 2.18, 0.1, "#246b78", rot);
    cube(0.8, 2.15, 0.34, 1.4, 0.14, 0.25, K);
    human(J, -0.8, 0, 1, "shock");
    let nana = q < 1.9 || q > 4.04;
    if (nana) human("nana", 0.76, 0, -1, "wave");
    flush();
    if (nana) {
      box(885, 365, 82, 103, G, 4, 5);
      box(895, 372, 9, 88, W);
      txt("LIVRO", 937, 418, 20, K);
    }
    if (q < 1.9) card("nana", 837);
    else if (q < 5.5)
      tag(nana ? "NANA ENTROU" : "NANA SAIU", 640, 109, 47, nana ? M : R);
    else {
      let x = 636 + 220 * sin(q * 1.8);
      actor("roger", x, 676, 1.47, 1, "", 1);
      box(x - 125, 380, 244, 210, "#e0914c", 9, 5);
      txt("FIGURINHAS", x, 475, 40, K, 218);
      if (i === 1094) card("roger", x, 616);
      if (i === 1093) tag("PORTA GIRATÓRIA", 640, 117);
    }
  }
}
function avenue() {
  if (i === 217) {
    show(["uiu"], "loja", 3.56 - 0.6 * u, 0, 1, ["wave"], true);
    tag("WILL", 900, 214);
  } else if (i === 228) {
    show(["carol"], "loja", 3.6, 0, 1, ["shock"], true);
    cube(0, 0.33, -0.4, 3, 0.14, 1, "#b83c42");
    for (let j = 0; j < 6; j++) {
      let x = 243 + j * 151 + 110 * sin(t),
        y = 496 - (1 - abs(2 * u - 1)) ** 4 * 279;
      dot(x, y, 73, W, 19, 3);
      dot(x, y - 19, 51, "#a34b26", 31);
      dot(x + 21, y - 39, 14, G, 8);
    }
    tag(u < 0.55 ? "CEIA DE NATAL" : "◀◀   REPLAY", 640, 100, 46);
  } else {
    stage("loja", 3.43);
    human("vini", -1.07, 0, 1, i === 1101 ? "shock" : "love");
    flush();
    if (L < 2.4 && i === 1100) card("vini", 346);
    if (i === 1100) {
      for (let k = 0; k < 6; k++) {
        let q = (L * 1.1 + k * 0.39) % 2.3;
        heart(439 + q * 416, 313 + 88 * sin(q * 6 + k), 1.27);
      }
      if (L > 3.3) tag("FATURA  /  R$ " + Math.floor(L ** 6), 788, 515, 50);
    } else {
      bot(860, 373, 1.52);
      tag("RECEBIDO  ✓✓", 640, 96, 44, M);
    }
  }
}
function rival() {
  show(
    ["kaylane", "mineiro"],
    "cine",
    3.95,
    0,
    0.98,
    ["love", "mad"],
    false,
    0.04,
  );
  box(509, 131, 262, 390, K, 4, 8, W);
  txt("CAPITÃO", 640, 257, 51, W);
  txt("PÁTRIA", 640, 329, 68, G);
  txt("PÔSTER RESERVADO", 640, 444, 21, W, 219, "Plex");
  if (i === 1102) {
    card("kaylane", 348);
    card("mineiro", 929);
  }
  if (i === 248 && L > 1.25) {
    close("mineiro", "mad", "cine");
    tag("UM PERSONAGEM.", 641, 585, 59);
  }
  if (i === 244) card("mineiro", 920);
}
function reveal() {
  if (i === 244 && L > 4.65) {
    show(["isa", "henrik", "reggie"], "cine", 3.75, 0, 1, [], true);
  } else if (i === 1103) {
    show(["nico"], "rua", 3.35, 0, 1, [], true);
    tag("LOCALIZAÇÃO INDISPONÍVEL");
  } else if (i === 264 || i === 266) {
    let q = sec(264);
    stage(
      "arena",
      i === 264 ? 5.1 - u * 2.6 : 4.72,
      0,
      i === 264 ? 2.02 : 1.39,
      -0.22 + 0.45 * ease(q / 7),
      0.63,
    );
    for (let j = 0; j < 4; j++)
      cube(0.18, j * 0.21, 0.33, 3 - j * 0.46, 0.22, 2 - j * 0.38, "#a75546");
    human(F, 0.21, 0.3, 1, "wave", 0, 0.85);
    if (i === 266) human(J, -1, -0.7, 1, "point");
    flush();
    if (i === 264) card(F, 665);
    else tag("MEU AJUDANTE", 720, 593, 54, M);
  } else rival();
}
function room(focus = 0, m1 = "", m2 = "", prop = "pasta") {
  stage(
    "arquivo",
    focus ? 1.61 - 0.16 * u : 3.39 + 0.21 * cos(t),
    focus * 0.71,
    focus ? 1.46 : 1.09,
    0.13 * sin(t * 0.6),
  );
  if (focus !== 1) human(J, -0.76, 0, 1, m1);
  if (focus !== -1) human(F, 0.76, 0, -1, m2);
  flush();
  cube(0, 0.5, -0.54, 3.7, 0.18, 0.97, "#8c4e35");
  cube(0, 0, -0.54, 3.4, 0.5, 0.77, "#57344a");
  if (prop === "pasta")
    for (let n = 0; n < (s > 12 ? 6 : 2); n++)
      cube(
        0.09,
        0.69 + 0.033 * n,
        -0.62,
        0.93,
        0.032,
        0.56,
        n % 2 ? G : W,
        0.1 * sin(n + t),
      );
  if (prop === "lata") plane(0, 0.99, -0.61, () => can(0, 0, 0.28, 4));
  if (prop === "agua")
    plane(0.57, 1.16 + 0.23 * sin(t * 4), -0.19, () => {
      box(-17, -34, 34, 67, "#a4e6ffe0", 8, 3);
      box(-15, -30, 30, 11, W);
    });
}
function pact() {
  if (i === 277 && L < 3) {
    stage("arquivo", 4.7 - 1.24 * u);
    human(J, -0.78, 1.21 - L * 0.4, 1, "", 1);
    human(F, 0.78, 1.21 - L * 0.4, -1, "", 1);
    flush();
    group(
      698,
      207 + 305 * E(0.96),
      1,
      () => box(-154, -91, 308, 182, G, 4, 6),
      -0.12,
    );
  } else if (i === 277 && L < 10) {
    room(-1, "shock");
    tag(
      L < 5
        ? "01  /  GALOS"
        : L < 7
          ? "02  /  INTANGIBILIDADE"
          : "03  /  CIÚME DE FICÇÃO",
      640,
      601,
    );
  } else
    room(
      i === 278 || i === 280 ? 1 : i === 279 ? -1 : 0,
      i === 280 ? "shock" : "",
      i === 280 ? "laugh" : "point",
    );
}
function paper() {
  desk();
  group(
    640,
    365,
    1 + 0.08 * sin(L * 0.83),
    () => {
      box(-489, -268, 1020, 578, "#1715247a");
      box(-510, -286, 1020, 572, "#f7e7c5");
      for (let n = 0; n < 18; n++)
        line([-481, -225 + n * 28, 484, -225 + n * 28], "#71443322", 1);
      for (let n = 0; n < 6; n++) dot(-487, -208 + n * 80, 8, "#573548");
    },
    0.032 * sin(t * 0.73),
  );
}
function link(a, b, q = 1) {
  line([...a, a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q], R, 8);
}
function cache(str) {
  box(225, 245, 830, 242, K, 14, 6, W);
  txt("AKAME  /  BACKUP", 640, 296, 29, M);
  txt(str, 640, 365, 52, W, 735);
  box(285, 423, 710 * E(0, 1.45), 18, M, 6);
}
function history() {
  if (i === 290 || i === 293) {
    paper();
    let q = sec(290),
      who = q < 4.95 ? "cacau" : q < 6.6 ? "nana" : q < 13 ? "santine" : "nana";
    tag("HISTÓRICO  /  UIU", 640, 109, 37, K, W);
    let multi = q > 9.75;
    let X = multi ? 247 : 413;
    link([X, 302], [X + 333, 302], ease((q - 2) / 1));
    slip("", X, 356, 0.79, -0.08, "uiu");
    if (q > 2) slip("CACAU", X + 333, 356, 0.8, 0.05, who);
    if (multi) {
      if (q < 13) {
        link([580, 313], [945, 315]);
        slip("", 945, 357, 0.8, -0.06, "reggie");
        tag("ANTES", 768, 257, 27);
      } else {
        slip("", 815, 373, 0.68, -0.04, "santine");
        slip("", 1035, 373, 0.68, 0.06, "reggie");
        if (q > 15.1) tag("VOLTARAM A CONVERSAR", 887, 551, 33, M);
      }
    }
    if (q < 9.75 || q >= 13)
      tag(
        q < 4.95
          ? "CACAU   /   RJ"
          : q < 6.6
            ? "DEPOIS: NANA"
            : q < 13
              ? "DEPOIS: SANTINE"
              : "VOLTOU PRA NANA",
        multi ? 400 : 640,
        563,
        40,
      );
  } else if (i === 295 || i === 296) {
    room(i === 295 ? 1 : -1, "mad", "shock");
  } else if (i === 299) {
    paper();
    cache("RESTAURANDO: NANA");
    if (L > 3.5) tag("RELACIONAMENTO EM CACHE", 640, 581, 44);
  } else room(0, "shock", "point", "lata");
}
function can(x, y, z, q) {
  group(
    x,
    y,
    z,
    () => {
      let gold = grad(
          -128,
          0,
          128,
          0,
          "#7c3a1b",
          "#fff8bb",
          "#fcbe4d",
          "#fff1a9",
          "#b97021",
        ),
        metal = grad(
          -126,
          0,
          126,
          0,
          "#4b101e",
          "#af1324",
          "#ff4332",
          "#bd1226",
          "#53091b",
        );
      dot(0, 206, 128, gold, 28);
      box(-128, -201, 256, 404, metal);
      dot(0, 200, 128, metal, 23);
      dot(0, -205, 129, gold, 30);
      dot(0, -206, 119, "#51202a", 21);
      dot(15, -205, 41, gold, 9);
      C.save();
      C.beginPath();
      C.rect(-127, -186, 254, 373);
      C.clip();
      let shift = 127 * sin(-1.28 * (1 - ease(q / 2)) + 0.16 * sin(2 * q));
      group(shift, 0, 1, () => {
        txt("UIU", 0, -103, 110, G);
        txt("CHOCOLATE BRANCO", 0, -29, 21, W);
        box(-152, 2, 310, 111, W);
        txt("50% CACAU", 0, 32, 42, "#611124");
        txt("50% NANA", 0, 85, 42, "#611124");
        for (let k = -14; k < 15; k++) box(k * 5, 136, k % 3 ? 2 : 4, 33, W);
      });
      C.restore();
      box(
        -127,
        -184,
        254,
        376,
        grad(
          -127,
          0,
          127,
          0,
          "#25051f66",
          "#ffffff22",
          "#ffffff00",
          "#310a2444",
        ),
      );
    },
    -0.08 + 0.042 * sin(q * 2),
  );
}
function commercial() {
  if (i === 321) {
    room(0, "shock", "laugh", "lata");
    return;
  }
  let q = sec(310);
  space("#83132d");
  glow(623, 391, 640, "#ff9424aa");
  for (let j = 0; j < 40; j++) {
    let x = rnd(j) * 1280,
      y = ((rnd(j + 8) * 780 + t * 38) % 780) - 28;
    group(
      x,
      y,
      0.36 + rnd(j) * 0.93,
      () => {
        box(-18, -17, 36, 34, j % 3 ? "#652328" : "#ffe4ae", 4, 2);
        box(-14, -13, 25, 21, j % 3 ? "#8b4333" : W, 3);
      },
      q + j,
    );
  }
  dot(640, 637, 542, "#441123", 61, 5, G);
  let x = q < 4.7 ? 640 : q < 6.8 ? 888 : q < 14 ? 640 : 429,
    z = q < 4.7 ? 1.14 + 0.1 * u : q < 6.8 ? 1.52 : q < 14 ? 1.16 : 1.06;
  can(x, 358, z, q);
  if (i === 1160) {
    big("CHOCOLATE", 391, 286, 90, W, 508);
    big("BRANCO", 386, 403, 110, G, 488);
  }
  if (i === 311) {
    big("50%", 235, 295, 93, G);
    big("CACAU", 235, 406, 77);
    if (L > 2.9) {
      big("50%", 1039, 295, 93, G);
      big("NANA", 1039, 406, 77);
    }
  }
  if (i === 313 || i === 1161) {
    group(
      868,
      308,
      i === 313 ? E(0.2) : 1,
      () => {
        dot(0, 0, 162, G, 162, 6, W);
        flag("AC", -76, -112, 152);
        txt("PASSOU PELO ACRE", 0, 38, 35, K, 263, "Punch");
        txt("NOVAS TEMPORADAS?", 0, 83, 24, K, 241, "Punch");
      },
      -0.11,
    );
    if (i === 1161) tag("PREÇO: CONSULTE O HISTÓRICO", 640, 604, 46);
  }
}
function draw(T) {
  t = T;
  A = film.cuts.findLast((a) => a.t <= t) || film.cuts[0];
  ({ i, s } = A);
  L = t - A.t;
  u = sat(L / A.d);
  C.lineCap = C.lineJoin = "round";
  C.save();
  let k = [113, 266, 310, 423, 1143].includes(i) ? 1 - E(0, 0.46) : 0;
  if (k) {
    let q = csSample(CS_PROFILES["handheld-normal-strong"], L, 0.9, 3);
    C.translate(640 + q.yaw * 3 * k, 360 + q.pitch * 3 * k);
    C.scale(1.06, 1.06);
    C.translate(-640, -360);
  }
  if (s < 14)
    [
      null,
      atlas,
      portal,
      tower,
      cinema,
      friends,
      tavin,
      topics,
      sport,
      avenue,
      reveal,
      pact,
      history,
      commercial,
    ][s]();
  else finalAct();
  C.restore();
  let time = t - film.cuts.find((a) => a.s === s).t;
  if ([3, 5, 8, 11, 15, 17, 21].includes(s) && time < 0.36) {
    let x = 1700 * sat(time / 0.36) - 150;
    line([x - 149, -20, x + 147, -20, x - 66, 740, x - 359, 740], G);
    line([x + 154, -20, x + 202, -20, x - 14, 740, x - 61, 740], K);
  }
}
function mineiro() {
  if (i === 327 || (i === 330 && L < 4.8)) {
    paper();
    let k = i === 327;
    slip("", 431, 357, 1, -0.13, k ? "uiu" : "kaylane");
    slip("", 869, 357, 1, 0.09, "mineiro");
    if (k) {
      big("≠", 646, 361, 101, R, 139);
      tag("OUTRA NOVELA", 640, 110);
    } else {
      heart(640, 344, 2);
      tag("KAY GOSTAVA DO MINEIRO", 640, 112);
    }
  } else if (i === 330) {
    show(["kaylane", "santine"], "rua", 3.26, 0, 1, ["wave", "point"]);
    tag("AMIGAS", 640, 584);
  } else if ([251, 252, 253].includes(i)) {
    show(
      ["santine", "mineiro"],
      "rua",
      2.74 - 0.22 * u,
      i === 252 ? 0.4 : -0.23,
      1.19,
      ["point", ""],
      false,
    );
    tag("RECONSTITUIÇÃO", 640, 621, 28, K, W);
  } else if (i === 254) {
    if (L < 2) {
      close("mineiro", "mad");
      tag("EU NÃO SOU DE NINGUÉM.", 640, 596, 55);
    } else if (L < 5.22) {
      show(L < 3.7 ? ["vini", "pedrin"] : ["roger", J], "loja", 3.58, 0, 1, [
        "wave",
        "shock",
      ]);
      say("Eu não sou de ninguém.", 637, 116);
    } else {
      space();
      bot(279, 378);
      tag("VÍNCULO:", 750, 238);
      big("EU NÃO SOU DE NINGUÉM", 767, 385, 74, M, 730);
    }
  } else if (i === 1120) {
    room(0, "point", "shock");
    say("Qual dos dois é o rival?", 670, 597);
  } else if (i === 1111 || i === 342) {
    if (i === 342 && L > 1.46) rival();
    else {
      paper();
      slip("CAPITÃO PÁTRIA", 441, 345, 1.12, -0.11);
      tag("RIVAL", 826, 342, 90, R, W);
    }
  } else if (i === 335) {
    close("kaylane", "", "cine");
    say("Se vc fosse confiável eu te contaria a situação", 640, 588, 35);
  } else if (i === 337) {
    paper();
    slip("", 640, 331, E(0, 0.36), -0.045, J);
    if (L > 0.61) tag("CONFIÁVEL?", 640, 537, 53, R, W);
  } else room(i === 339 ? -1 : 0, "shock", "laugh");
}
function recover() {
  if (i === 348) {
    paper();
    slip("", 400, 361, 0.97, -0.12, "isa");
    if (L > 1.87) slip("", 863, 361, E(1.87), 0.12, "henrik");
    tag(L > 4.2 ? "!NAMORAR" : "RECUPERAÇÃO DE MEMÓRIA", 640, 115);
  } else if ([349, 350, 352].includes(i)) {
    show(["isa", J], "arquivo", 2.51, i === 350 ? 0.28 : -0.32, 1.26, [
      "shock",
      "point",
    ]);
    say(
      i === 349
        ? "quem é henrikkk"
        : i === 352
          ? "n sei"
          : "O cara do !namorar",
      640,
      593,
    );
  } else if (i === 356) {
    paper();
    cache("!namorar  /  ACEITO");
    tag("RECONSTITUIÇÃO  •  COMANDO DO BOT", 640, 551, 32);
    if (u > 0.55) tag("NÃO COMPROVA NAMORO", 640, 137, 39, R, W);
  } else if (i === 1130) {
    room(0, "shock", "laugh");
    say("Até o computador aprendeu a resenha.", 640, 579, 37);
  } else {
    space();
    bot(640, 244, 1.26);
    tag(
      i === 353
        ? "QUEM?"
        : u < 0.56
          ? "BUSCAR HENRIK…"
          : "ARQUIVO NÃO ENCONTRADO",
      640,
      483,
      52,
      M,
    );
    if (i === 359) tag("ISA.EXE", 640, 101, 32, K, W);
  }
}
function soap() {
  let q = sec(1122);
  if (i === 1121) {
    paper();
    let a = 1.3 * L;
    dot(640, 363, 200, null, 202, 12, "#b9a288");
    for (let k of [-1, 1])
      dot(640 + 200 * k * cos(a), 363 + 201 * k * sin(a), 19, R);
    slip("", 369, 357, 0.88, -0.09, "tai");
    slip("", 914, 357, 0.88, 0.09, "santana");
    card("tai", 366, 585, 0.95);
    card("santana", 907, 585, 0.95);
    tag(
      ["DISCUSSÃO", "BLOQUEIO", "VOLTAM A CONVERSAR", "DISCUSSÃO"][
        min(3, Math.floor(L / 1.81))
      ],
      640,
      100,
    );
  } else if (i === 1114 || i === 1123 || i === 376) {
    room(i === 376 ? -1 : 0, i === 1114 ? "" : "beard", "point");
  } else if (i === 1112) {
    paper();
    for (let k = 0; k < 24; k++)
      dot(
        638 + 208 * cos((k * PI) / 12 + t),
        358 + 210 * sin((k * PI) / 12 + t),
        k * 0.53,
        R,
      );
    big("CONTINUA", 640, 353, 94, G);
    tag("TAI  +  SANTANA", 640, 608, 38);
  } else if (q > 2.55 && q < 4.27) {
    space("#7c2749");
    big("FIM", 640, 471 - (q - 2.55) * 165, 131);
    txt("TAI     •     SANTANA", 640, 601 - (q - 2.55) * 165, 41);
    if (q > 3.57) tag("NOVA MENSAGEM", 640, 517, 49, M);
  } else {
    let b = q < 4.27 ? q : (q - 4.27) % (q > 6 ? 1.02 : 2.3),
      f = ease((b - 0.99) / 1.29);
    stage("novela", 3.99 - 0.6 * ease(b), 0, 0.99, 0);
    human("tai", -0.56 - f * 2, 0, f ? -1 : 1, "mad", f ? 1 : 0);
    human("santana", 0.56 + f * 2, 0, f ? 1 : -1, "mad", f ? 1 : 0);
    flush();
    for (let k = 0; k < 22; k++)
      dot(
        rnd(k) * 1280 + 41 * sin(t + k),
        (t * 158 + k * 116) % 739,
        7,
        "#ff6784",
        4,
      );
    tag(q < 4.27 ? "ÚLTIMO EPISÓDIO" : "EPISÓDIO SEGUINTE", 640, 586, 55, K, G);
  }
}
function qc(id, str, x = 640, y = 359, z = 1) {
  group(
    x,
    y,
    z,
    () => {
      box(-425, -112, 867, 252, "#19132955", 37);
      box(-432, -124, 864, 248, W, 37, 5);
      C.save();
      C.beginPath();
      C.arc(-313, 0, 84, 0, 7);
      C.clip();
      box(-400, -91, 179, 185, cast[id].coat);
      actor(id, -317, 456, 1.5);
      C.restore();
      txt(
        cast[id].displayName + "    /    QC",
        77,
        -49,
        33,
        "#aa3742",
        565,
        "Punch",
      );
      txt(str, 73, 27, 53, K, 601, "Plex");
    },
    -0.036,
  );
}
function museum() {
  if (i === 391) {
    room(L > 3.4 ? -1 : 0, "shock", "point");
    if (L > 3.4)
      for (let j of [-1, 1])
        for (let k = 0; k < 3; k++)
          group(640 + j * (400 + 42 * sin(t + k)), 150 + 191 * k, 0.44, () =>
            slip("", 0, 0, 1, sin(t + k) * 0.23, ["tavin", "john", "roger"][k]),
          );
  } else if (i === 393) room(1, "", "point");
  else if (i === 394) {
    paper();
    if (L < 4.72) {
      tag("JOÃO", 385, 184, 38, R, W);
      say("Eu tô fazendo pesquisa.", 552, 288, 42);
      if (L > 1.56) {
        tag("ELIAS  /  RESPONDER", 827, 439, 34, K, W);
        big("QC", 848, 541, 78, M);
      }
    } else {
      qc(J, "Eu tô fazendo pesquisa.", 640, 350, E(4.72));
      tag("AKAME  /  FIGURINHA CRIADA", 640, 576, 38, M);
    }
  } else if (i === 449) {
    show([J, F], "museu", 3.6, 0, 0.96, ["point", "laugh"]);
    if (L > 0.78) qc(J, "Eu tava pesquisando.", 640, 541, E(0.78) * 0.76);
  } else {
    stage("museu", 2.61 + 2.27 * u, 1 - u * 2, 1.25, 0.22 * cos(t));
    human("roger", -0.84, 0, 1, "wave");
    flush();
    for (let k = 0; k < 9; k++)
      cube(
        0.5,
        0.18 * k,
        0,
        1.32,
        0.17,
        0.96,
        k % 2 ? G : "#cd533a",
        0.11 * cos(t + k),
      );
    tag("ACERVO DO ROGER", 640, 587, 45);
  }
}
function nico() {
  if (i === 1131 || i === 1132) {
    desk();
    let q = sec(1131),
      zoom = ease((q - 1.45) / 2.24) - ease((q - 4.45) / 0.39),
      z = 0.39 + 1.64 * zoom;
    group(
      640,
      226 + 119 * zoom,
      z,
      () => {
        box(-225, -476, 450, 1569, W);
        if (flags.nico.naturalWidth)
          C.drawImage(flags.nico, -209, -460, 418, 1536);
      },
      -0.045 + 0.045 * ease(q / 2),
    );
    if (i === 1131) {
      card("nico", 298, 565);
      tag("A FIGURINHA DO NICO", 905, 133, 34);
    } else {
      say("O CARA INTEIRO, PORRA!", 640, 594, 41);
      tag("JÁ TÁ INTEIRO.", 965, 185, 38);
    }
  } else if (i === 1133) {
    if (L < 2.21) {
      room(0, "shock", "point");
      say("E ainda tem o QC do Nico…", 640, 586);
    } else if (L < 6.84) {
      paper();
      qc("nico", "Soltandoporrapelabunda", 640, 340, E(2.21));
      tag("FALA REGISTRADA PELO QC", 640, 543, 37);
      if (L > 5.22) {
        for (let j of [-1, 0, 1])
          link([640 + j * 144, 426], [640 + j * 310, 614], E(5.22));
        tag("?", 640, 604, 48, R, W);
      }
    } else room(0, "shock", "shock");
  } else {
    close(J, "mad", "arquivo");
    tag("VOCÊS INTERPRETAM.", 640, 592, 52);
  }
}
function astry() {
  if (i === 419) {
    paper();
    qc(F, "Nunca tive tanta convicção…", 640, 354, 1 + 1.3 * E(2.58));
    tag("O INFORMANTE", 640, 98);
  } else if (i === 423 || i === 1140) {
    stage(
      "vitral",
      4.6 - 2.41 * ease(sec(423) / 7),
      0,
      1.67,
      0.18 * sin(t),
      0.68,
    );
    for (let j = 0; j < 3; j++)
      cube(0, 0.14 * j, 0.32, 3.9 - j * 0.5, 0.14, 1.84 - j * 0.21, "#504559");
    human(F, 0, 0, 1, "wave", 0, 0.42);
    flush();
    cube(0, 0, -0.36, 0.99, 1.32, 0.52, "#823d37");
    cube(0, 1.28, -0.36, 1.17, 0.12, 0.63, G);
    for (let j = 0; j < 35; j++) {
      let x = rnd(j) * 1280,
        y = 727 - ((j * 66 + t * 125) % 784);
      dot(x, y, 3 + rnd(j) * 3, G);
    }
    if (i === 423) {
      tag(
        L < 4.12
          ? "ESSA PORRA DEVERIA SER NUKADA"
          : "EU ODEIO TODOS DO TIME ASTRY!",
        640,
        593,
        47,
        K,
        G,
      );
      tag("QC  /  DRAMATIZAÇÃO", 640, 86, 26);
    } else {
      for (let n = 0; n < 8; n++)
        tag(
          "+99",
          n % 2 ? 1051 : 221,
          678 - ((L * 137 + n * 118) % 614),
          34,
          R,
          W,
        );
      tag("NUKAR = CAOS DE BOTS E NOTIFICAÇÕES", 640, 594, 43, M);
    }
  } else room(i === 1141 ? -1 : i === 1124 ? 1 : 0, "shock", "", "agua");
}
function evidence() {
  if (i === 439 || i === 442) {
    let q = sec(439);
    stage("rua", 3.72, 1.9 * sin(q * 0.78), 1, 0.1 * sin(q));
    ["john", "julia", "vini", "isa", "pedrin", "nana", "tavin"].forEach(
      (id, n) => {
        let x = n * 1.17 - 3.5;
        human(id, x, 0.27, x > cam[0] ? 1 : -1, "", 0, 0, 0.17 * sin(q + n));
        plane(x, 1.85, 0.27, () => txt("…", 0, 0, 56, W));
      },
    );
    flush();
    group(
      631 + 170 * sin(q * 4),
      725,
      1.14,
      () => {
        line([0, 0, 0, -191], K, 39);
        dot(0, -201, 41, "#4d5169", 54, 5);
        box(-59, -165, 118, 66, M, 9, 5);
        txt("M", 0, -131, 42, K);
      },
      0.31 * sin(t * 3),
    );
    tag(i === 442 ? "NINGUÉM?" : "300+ INTEGRANTES");
  } else if (i === 1051 || i === 1142) {
    close("john", "mad");
    if (i === 1142) say("Até o meu Gêmeo, pô…", 640, 586);
  } else if (i === 444) {
    show([F], "rua", 3.2, 0, 1, ["wave"]);
    box(482, 401, 300, 164, G, 10, 5);
    txt("PROVAS", 632, 481, 65, K);
  } else if (i === 448 || i === 339) {
    room(i === 448 ? 1 : -1, "mad", "laugh");
  } else if (i === 451) {
    paper();
    qc(J, "Eu tava fazendo pesquisa!", 640, 351, 1 - E(1.1, 0.28));
    if (L < 1.1) tag("APAGAR", 640, 574, 39, R, W);
    else cache("RESTAURANDO: JOÃO");
  } else if (i === 1143) {
    room(0, "shock", "laugh");
    say("ESSA NÃO, CARALHO!", 640, 597);
  } else {
    paper();
    slip("", 638, 301, 1, -0.12, J);
    tag("022   /   SUSPEITO", 651, 415, 41, R, W);
    tag("VIREI PROVA NO MEU PRÓPRIO DOCUMENTÁRIO.", 640, 581, 42, K, G);
  }
}
function street() {
  let q = sec(466),
    x = -6.7 + q * 0.86;
  stage("rua", 4.1 + 0.94 * cos(q * 0.48), x, 1.13, 0.19 * cos(q * 0.4), 1.48);
  let ids = [
    "roger",
    "nana",
    "pedrin",
    "tavin",
    "john",
    "sol",
    "julia",
    "mateus",
    "dash",
    "rebecca",
    "leo",
    "gigica",
    "santi",
    "nathally",
    "mineiro",
    "kaylane",
    "isa",
    "henrik",
    "santine",
    "reggie",
    "tai",
    "santana",
    "carol",
    "vini",
    "uiu",
    "nico",
  ];
  ids.forEach((id, n) => {
    let X = n < 15 ? n - 7 : (n - 15) * 1.29 - 6.45,
      Z = n < 15 ? 0.66 : 1.72;
    if (abs(X - x) > 5) return;
    human(id, X, Z, n % 2 ? -1 : 1, n % 3 ? "wave" : "laugh");
  });
  flush();
  plane(-0.66, 1.67, 0.3, () => bot(0, 0, 0.52));
  plane(-5, 0.8, -0.21, () => can(0, 0, 0.58, q));
  human(J, x - 0.8, -0.91, 1, "", 1);
  flush();
  if (q > 12.7) tag("EU NÃO SOU DE NINGUÉM", 758, 104, 33);
}
function invite() {
  if (i !== 482) {
    stage("rua", 4.53 - 0.56 * u, 0, 1.09, 0.07);
    gate(640, 336, 0.96);
    human(J, -1.28, 0, 1, i === 476 ? "shock" : "laugh");
    human(F, 1.28, 0, -1, "point");
    flush();
    group(640, 574, 0.15 + 1.12 * ease(sec(157) / 2.9), () => {
      dot(0, -260, 35, K);
      box(-48, -222, 96, 130, K, 24);
      for (let j of [-1, 1]) line([j * 23, -110, j * 27, -6], K, 32);
    });
  } else if (L < 5.15) {
    space();
    map(640, 364, 1.1, 8);
    dot(637, 350, 95 - 80 * u, null, 95 - 80 * u, 7, G);
    dot(637, 350, 16, G);
  } else if (L < 8.74) {
    space("#106e72");
    big("MATRIX", 640, 321, 228);
    tag("ENTRE NO MATRIX", 640, 499, 57, M);
  } else if (L < 12) {
    space();
    [
      ["JOÃO", "ROTEIRO E NARRAÇÃO"],
      ["ELIAS", "COLABORAÇÃO"],
      ["MATEUS", "ECOSSISTEMA"],
      ["DASH", "ADMINISTRAÇÃO"],
      ["LÉO", "LIZY MOVE"],
    ].forEach(([id, role], n) => {
      txt(role, 437, 167 + n * 98, 31, M, 390, "Plex");
      txt(id, 823, 167 + n * 98, 61, W);
    });
  } else {
    stage("loja", 2.96);
    can(640, 352, 1, L);
    tag("EU NÃO SOU DE NINGUÉM.", 640, 613, 43);
    if (L > 13.28) tag("VENDIDO.", 910, 271, 53, R, W);
  }
}
function finalAct() {
  [mineiro, recover, soap, museum, nico, astry, evidence, street, invite][
    s - 14
  ]();
}
