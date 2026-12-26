(() => {
  "use strict";
  const COLORS = ["#f28a43", "#59bde8", "#e8c36c", "#63cdb6", "#a58be8", "#ee79a8"];
  const FACE_COLORS = ["#fff7e9", "#e8f6fa", "#51413e", "#fff", "#d6a17d", "#fff0f5"];
  const VALID_ACCESSORIES = new Set(["none", "bandana", "glasses", "beanie"]);
  const dark = "#453849";
  const cache = [];
  let iconCache = {};
  let currentAccessory = "none";
  let lastBuildSize = 128;

  function round(c, x, y, w, h, r) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
  }

  function drawStar(c, cx, cy, spikes, outerR, innerR, color) {
    c.fillStyle = color;
    c.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = -Math.PI / 2 + (i * Math.PI) / spikes;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
  }

  function drawAccessory(c, acc) {
    if (!acc || acc === "none") return;
    c.save();
    c.lineJoin = "round";
    c.lineCap = "round";

    if (acc === "bandana") {
      const g = c.createLinearGradient(0, .25, 0, .46);
      g.addColorStop(0, "#ff5c6c");
      g.addColorStop(1, "#c82337");
      c.fillStyle = g;
      c.strokeStyle = "#5c1520";
      c.lineWidth = .028;
      c.beginPath();
      c.moveTo(-.27, .265);
      c.quadraticCurveTo(0, .315, .27, .265);
      c.quadraticCurveTo(.15, .39, 0, .445);
      c.quadraticCurveTo(-.15, .39, -.27, .265);
      c.closePath();
      c.fill();
      c.stroke();

      c.strokeStyle = "rgba(255,245,235,.75)";
      c.lineWidth = .016;
      c.beginPath();
      c.moveTo(-.22, .282);
      c.quadraticCurveTo(0, .325, .22, .282);
      c.stroke();

      c.fillStyle = "#fff5eb";
      for (const [dx, dy, dr] of [[-.095, .34, .019], [0, .385, .021], [.095, .34, .019]]) {
        c.beginPath();
        c.arc(dx, dy, dr, 0, Math.PI * 2);
        c.fill();
      }
      c.fillStyle = "#ffd64a";
      c.strokeStyle = "#7a4a12";
      c.lineWidth = .016;
      c.beginPath();
      c.arc(0, .315, .034, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    } else if (acc === "glasses") {
      c.strokeStyle = "#221b2b";
      c.lineWidth = .034;
      c.beginPath();
      c.moveTo(-.33, -.035);
      c.lineTo(-.24, -.025);
      c.moveTo(.24, -.025);
      c.lineTo(.33, -.035);
      c.moveTo(-.05, -.022);
      c.quadraticCurveTo(0, -.045, .05, -.022);
      c.stroke();

      for (const sx of [-1, 1]) {
        const lx = sx * .142;
        const w = .205, h = .142;
        const x0 = lx - w / 2, y0 = -.072;
        const lensGrad = c.createLinearGradient(x0, y0, x0, y0 + h);
        lensGrad.addColorStop(0, "#2f4e73");
        lensGrad.addColorStop(.5, "#19263c");
        lensGrad.addColorStop(1, "#0f1524");
        c.fillStyle = lensGrad;
        c.strokeStyle = "#1c1624";
        c.lineWidth = .028;
        c.beginPath();
        c.roundRect(x0, y0, w, h, [.032, .032, .062, .062]);
        c.fill();
        c.stroke();

        c.save();
        c.beginPath();
        c.roundRect(x0 + .01, y0 + .01, w - .02, h - .02, [.026, .026, .055, .055]);
        c.clip();
        c.strokeStyle = "rgba(255,255,255,.55)";
        c.lineWidth = .028;
        c.beginPath();
        c.moveTo(lx - .065, y0 + h);
        c.lineTo(lx + .015, y0 - .02);
        c.stroke();
        c.strokeStyle = "rgba(255,255,255,.32)";
        c.lineWidth = .013;
        c.beginPath();
        c.moveTo(lx - .015, y0 + h);
        c.lineTo(lx + .065, y0 - .02);
        c.stroke();
        c.restore();
      }
    } else if (acc === "beanie") {
      c.fillStyle = "#fff8eb";
      c.strokeStyle = "#7b5c43";
      c.lineWidth = .024;
      c.beginPath();
      c.arc(0, -.42, .078, 0, Math.PI * 2);
      c.fill();
      c.stroke();

      c.save();
      c.beginPath();
      c.moveTo(-.265, -.19);
      c.bezierCurveTo(-.26, -.365, -.12, -.41, 0, -.41);
      c.bezierCurveTo(.12, -.41, .26, -.365, .265, -.19);
      c.closePath();
      c.save();
      c.clip();
      const domeGrad = c.createLinearGradient(0, -.41, 0, -.19);
      domeGrad.addColorStop(0, "#35a79c");
      domeGrad.addColorStop(1, "#1e6e70");
      c.fillStyle = domeGrad;
      c.fillRect(-.3, -.42, .6, .25);
      c.fillStyle = "#ffd15c";
      c.fillRect(-.3, -.295, .6, .048);
      c.fillStyle = "#ff7854";
      c.fillRect(-.3, -.26, .6, .022);
      c.restore();
      c.strokeStyle = "#18464a";
      c.lineWidth = .026;
      c.stroke();
      c.restore();

      const cuffGrad = c.createLinearGradient(0, -.235, 0, -.13);
      cuffGrad.addColorStop(0, "#4cc2b5");
      cuffGrad.addColorStop(1, "#27817f");
      c.fillStyle = cuffGrad;
      c.strokeStyle = "#18464a";
      c.lineWidth = .026;
      c.beginPath();
      c.roundRect(-.285, -.23, .57, .098, .046);
      c.fill();
      c.stroke();

      c.strokeStyle = "rgba(255,255,255,.35)";
      c.lineWidth = .014;
      for (let kx = -.21; kx <= .21; kx += .07) {
        c.beginPath();
        c.moveTo(kx, -.215);
        c.lineTo(kx, -.148);
        c.stroke();
      }
    }
    c.restore();
  }

  function dog(c, type, x, y, s, acc = currentAccessory) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.shadowColor = "#493b5530";
    c.shadowBlur = 5;
    c.shadowOffsetY = 3;
    c.fillStyle = COLORS[type];
    round(c, -.46, -.46, .92, .92, .22);
    c.shadowBlur = 0;
    c.shadowOffsetY = 0;

    c.fillStyle = type === 2 || type === 4 ? "#754b43" : type === 5 ? "#c34f82" : type === 3 ? "#f8f6e9" : type === 1 ? "#eef8fa" : "#d96f35";
    c.beginPath();
    if (type === 0 || type === 1) {
      c.moveTo(-.31, -.18); c.lineTo(-.43, -.52); c.quadraticCurveTo(-.15, -.48, -.12, -.2);
      c.moveTo(.31, -.18); c.lineTo(.43, -.52); c.quadraticCurveTo(.15, -.48, .12, -.2);
    } else if (type === 2) {
      c.ellipse(-.34, -.16, .13, .2, -.4, 0, Math.PI * 2);
      c.ellipse(.34, -.16, .13, .2, .4, 0, Math.PI * 2);
    } else if (type === 4) {
      c.ellipse(-.39, -.02, .12, .34, -.25, 0, Math.PI * 2);
      c.ellipse(.39, -.02, .12, .34, .25, 0, Math.PI * 2);
    } else {
      c.ellipse(-.32, -.22, .13, .18, -.5, 0, Math.PI * 2);
      c.ellipse(.32, -.22, .13, .18, .5, 0, Math.PI * 2);
    }
    c.fill();

    c.fillStyle = FACE_COLORS[type];
    c.beginPath();
    c.ellipse(0, .08, .32, .29, 0, 0, Math.PI * 2);
    c.fill();

    if (type === 1) {
      c.fillStyle = "#34404d";
      c.beginPath();
      c.ellipse(0, -.03, .34, .13, 0, Math.PI, Math.PI * 2);
      c.fill();
    }
    if (type === 3) {
      c.fillStyle = "#333";
      [[-.22, -.13], [.2, .02], [-.12, .25]].forEach(p => {
        c.beginPath();
        c.arc(p[0], p[1], .055, 0, 7);
        c.fill();
      });
    }
    if (type === 5) {
      c.fillStyle = "#f5b5d1";
      for (let i = -2; i <= 2; i++) {
        c.beginPath();
        c.arc(i * .13, -.29 - Math.abs(i) * .025, .105, 0, 7);
        c.fill();
      }
    }
    c.fillStyle = dark;
    [-.13, .13].forEach(a => {
      c.beginPath();
      c.arc(a, -.01, .035, 0, 7);
      c.fill();
    });
    c.fillStyle = type === 2 ? "#2d2528" : "#6a4140";
    c.beginPath();
    c.ellipse(0, .13, .07, .05, 0, 0, 7);
    c.fill();
    c.strokeStyle = "#754d4d";
    c.lineWidth = .025;
    c.beginPath();
    c.moveTo(0, .17); c.quadraticCurveTo(-.08, .25, -.14, .2);
    c.moveTo(0, .17); c.quadraticCurveTo(.08, .25, .14, .2);
    c.stroke();

    c.fillStyle = "#fff";
    c.beginPath();
    c.ellipse(-.2, -.29, .08, .035, -.5, 0, 7);
    c.fill();

    drawAccessory(c, acc);
    c.restore();
  }

  function drawBlink(c, type, x, y, size, scale = 1) {
    if (currentAccessory === "glasses") return;
    const s = size * scale * .88;
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.fillStyle = FACE_COLORS[type] || "#fff7e9";
    for (const ex of [-.13, .13]) {
      c.beginPath();
      c.arc(ex, -.01, .042, 0, Math.PI * 2);
      c.fill();
    }
    if (type === 1) {
      c.fillStyle = "#34404d";
      c.beginPath();
      c.ellipse(0, -.03, .34, .13, 0, Math.PI, Math.PI * 2);
      c.fill();
    }
    if (type === 3) {
      c.fillStyle = "#333";
      c.beginPath();
      c.arc(.2, .02, .055, 0, Math.PI * 2);
      c.fill();
    }
    c.strokeStyle = type === 2 ? "#241b1e" : dark;
    c.lineWidth = .025;
    c.lineCap = "round";
    for (const ex of [-.13, .13]) {
      c.beginPath();
      c.moveTo(ex - .04, -.006);
      c.quadraticCurveTo(ex, .022, ex + .04, -.006);
      c.stroke();
    }
    c.restore();
  }

  function traceBonePath(c) {
    const kx = .275, ky = .112, r = .135, aNeck = .35;
    const aCleft = Math.atan2(ky, Math.sqrt(r * r - ky * ky));
    const nx = kx + r * Math.cos(Math.PI + aNeck);
    const ny = ky + r * Math.sin(aNeck);
    c.beginPath();
    c.moveTo(0, -.082);
    c.bezierCurveTo(.115, -.082, .136, -.125, nx, -ny);
    c.arc(kx, -ky, r, Math.PI + aNeck, aCleft, false);
    c.arc(kx, ky, r, -aCleft, Math.PI - aNeck, false);
    c.bezierCurveTo(.136, .125, .115, .082, 0, .082);
    c.bezierCurveTo(-.115, .082, -.136, .125, -nx, ny);
    c.arc(-kx, ky, r, aNeck, Math.PI + aCleft, false);
    c.arc(-kx, -ky, r, Math.PI - aCleft, Math.PI * 2 - aNeck, false);
    c.bezierCurveTo(-.136, -.125, -.115, -.082, 0, -.082);
    c.closePath();
  }

  function drawBone(c, x, y, size, angle = -.14) {
    c.save();
    c.translate(x, y);
    if (angle) c.rotate(angle);
    c.scale(size, size);
    c.lineJoin = "round";
    c.lineCap = "round";

    traceBonePath(c);
    c.shadowColor = "rgba(69,43,20,.38)";
    c.shadowBlur = Math.max(2, size * .08);
    c.shadowOffsetY = Math.max(1, size * .04);
    c.strokeStyle = "rgba(255,255,255,.95)";
    c.lineWidth = .135;
    c.stroke();

    c.shadowBlur = 0;
    c.shadowOffsetY = 0;
    c.strokeStyle = "#7c4d1e";
    c.lineWidth = .07;
    c.stroke();

    const grad = c.createLinearGradient(0, -.25, 0, .25);
    grad.addColorStop(0, "#fffef7");
    grad.addColorStop(.4, "#fff0bc");
    grad.addColorStop(.78, "#f4c052");
    grad.addColorStop(1, "#d89128");
    c.fillStyle = grad;
    c.fill();

    c.strokeStyle = "rgba(255,255,255,.82)";
    c.lineWidth = .036;
    c.beginPath();
    c.moveTo(-.12, -.044);
    c.lineTo(.12, -.044);
    c.stroke();

    c.fillStyle = "rgba(255,255,255,.9)";
    c.beginPath();
    c.ellipse(-.285, -.165, .056, .024, -.52, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.ellipse(.255, -.168, .048, .022, -.32, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = "rgba(255,250,220,.55)";
    c.beginPath();
    c.arc(.325, .145, .017, 0, Math.PI * 2);
    c.fill();

    c.restore();
  }

  function drawPawPrint(c, cx, cy, size, angle = -.18, withHalo = true) {
    c.save();
    c.translate(cx, cy);
    if (angle) c.rotate(angle);
    c.scale(size, size);
    c.lineJoin = "round";
    c.lineCap = "round";

    const traceMainPad = () => {
      c.beginPath();
      c.moveTo(0, -.045);
      c.bezierCurveTo(.115, -.09, .255, .015, .24, .155);
      c.bezierCurveTo(.228, .268, .122, .305, 0, .252);
      c.bezierCurveTo(-.122, .305, -.228, .268, -.24, .155);
      c.bezierCurveTo(-.255, .015, -.115, -.09, 0, -.045);
      c.closePath();
    };
    const toes = [
      [-.305, -.065, .094, .12, -.52],
      [-.115, -.24, .098, .128, -.18],
      [.115, -.24, .098, .128, .18],
      [.305, -.065, .094, .12, .52]
    ];

    if (withHalo) {
      c.save();
      c.shadowColor = "rgba(56,30,12,.42)";
      c.shadowBlur = Math.max(2, size * .12);
      c.shadowOffsetY = Math.max(1, size * .05);
      c.fillStyle = "rgba(255,250,238,.96)";
      c.strokeStyle = "rgba(255,250,238,.96)";
      c.lineWidth = .14;
      traceMainPad(); c.fill(); c.stroke();
      for (const [tx, ty, rx, ry, rot] of toes) {
        c.save(); c.translate(tx, ty); c.rotate(rot);
        c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); c.fill(); c.stroke();
        c.restore();
      }
      c.restore();
    }

    c.strokeStyle = "#3f220e";
    c.lineWidth = .062;
    traceMainPad(); c.stroke();
    for (const [tx, ty, rx, ry, rot] of toes) {
      c.save(); c.translate(tx, ty); c.rotate(rot);
      c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); c.stroke();
      c.restore();
    }

    const mainGrad = c.createLinearGradient(0, -.08, 0, .28);
    mainGrad.addColorStop(0, "#b57a48");
    mainGrad.addColorStop(.52, "#7b4a26");
    mainGrad.addColorStop(1, "#4e2c13");
    c.fillStyle = mainGrad;
    traceMainPad(); c.fill();

    for (const [tx, ty, rx, ry, rot] of toes) {
      c.save(); c.translate(tx, ty); c.rotate(rot);
      const toeGrad = c.createLinearGradient(0, -ry, 0, ry);
      toeGrad.addColorStop(0, "#bc814f");
      toeGrad.addColorStop(.55, "#7e4d28");
      toeGrad.addColorStop(1, "#4f2d14");
      c.fillStyle = toeGrad;
      c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    c.fillStyle = "rgba(255,236,204,.55)";
    c.beginPath(); c.ellipse(-.078, .085, .07, .032, -.45, 0, Math.PI * 2); c.fill();
    for (const [tx, ty, rx, ry, rot] of toes) {
      c.save(); c.translate(tx, ty); c.rotate(rot);
      c.fillStyle = "rgba(255,236,204,.6)";
      c.beginPath(); c.ellipse(-rx * .24, -ry * .3, rx * .3, ry * .2, -.3, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    c.restore();
  }

  function drawDirt(c, cellX, cellY, size) {
    c.save();
    c.translate(cellX * size + size / 2, cellY * size + size / 2);
    c.scale(size, size);
    c.lineJoin = "round";
    c.lineCap = "round";

    const blobs = [
      [-.325, -.315, .068],
      [.335, -.3, .058],
      [-.32, .32, .072],
      [-.378, .04, .044]
    ];
    const droplets = [
      [-.16, -.435, .022],
      [.17, -.438, .018],
      [-.435, .21, .02],
      [.435, -.1, .019]
    ];

    c.save();
    c.shadowColor = "rgba(56,30,12,.32)";
    c.shadowBlur = Math.max(2, size * .05);
    c.shadowOffsetY = Math.max(1, size * .02);
    c.strokeStyle = "#3f220e";
    c.fillStyle = "#3f220e";
    c.lineWidth = .092;
    c.beginPath(); c.roundRect(-.372, -.372, .744, .744, .175); c.stroke();
    for (const [bx, by, br] of blobs) {
      c.beginPath(); c.arc(bx, by, br + .024, 0, Math.PI * 2); c.fill();
    }
    c.restore();

    for (const [dx, dy, dr] of droplets) {
      c.fillStyle = "#3f220e";
      c.beginPath(); c.arc(dx, dy, dr + .012, 0, Math.PI * 2); c.fill();
    }

    const frameGrad = c.createLinearGradient(0, -.42, 0, .42);
    frameGrad.addColorStop(0, "#b87c47");
    frameGrad.addColorStop(.5, "#87532c");
    frameGrad.addColorStop(1, "#5c3518");
    c.strokeStyle = frameGrad;
    c.fillStyle = frameGrad;
    c.lineWidth = .044;
    c.beginPath(); c.roundRect(-.372, -.372, .744, .744, .175); c.stroke();
    for (const [bx, by, br] of blobs) {
      c.beginPath(); c.arc(bx, by, br, 0, Math.PI * 2); c.fill();
    }
    for (const [dx, dy, dr] of droplets) {
      c.fillStyle = "#9c6438";
      c.beginPath(); c.arc(dx, dy, dr, 0, Math.PI * 2); c.fill();
    }

    c.strokeStyle = "rgba(255,235,204,.48)";
    c.lineWidth = .016;
    c.beginPath(); c.moveTo(-.2, -.382); c.lineTo(.2, -.382); c.stroke();

    c.fillStyle = "rgba(255,240,214,.62)";
    for (const [bx, by, br] of blobs) {
      c.beginPath(); c.ellipse(bx - br * .28, by - br * .3, br * .34, br * .2, -.5, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = "rgba(255,240,218,.58)";
    for (const [dx, dy, dr] of droplets) {
      c.beginPath(); c.arc(dx - dr * .25, dy - dr * .25, dr * .32, 0, Math.PI * 2); c.fill();
    }
    c.restore();

    drawPawPrint(c, cellX * size + size * .735, cellY * size + size * .74, size * .42, -.18, true);
  }

  function drawIce(c, cellX, cellY, size) {
    c.save();
    c.translate(cellX * size + size / 2, cellY * size + size / 2);
    c.scale(size, size);
    c.lineJoin = "round";
    c.lineCap = "round";

    const s = .78, hs = s / 2, r = .175;

    c.save();
    c.beginPath(); c.roundRect(-hs, -hs, s, s, r); c.clip();

    const vig = c.createRadialGradient(0, -.04, .08, 0, 0, .56);
    vig.addColorStop(0, "rgba(235,252,255,.05)");
    vig.addColorStop(.55, "rgba(155,228,255,.19)");
    vig.addColorStop(1, "rgba(76,184,242,.56)");
    c.fillStyle = vig;
    c.fillRect(-hs, -hs, s, s);

    c.fillStyle = "rgba(68,170,228,.36)";
    c.fillRect(-hs, hs - .09, s, .09);

    c.save();
    c.rotate(-.62);
    c.fillStyle = "rgba(255,255,255,.38)";
    c.fillRect(-.25, -.58, .1, 1.16);
    c.fillStyle = "rgba(255,255,255,.26)";
    c.fillRect(-.11, -.58, .038, 1.16);
    c.restore();

    c.fillStyle = "rgba(255,255,255,.68)";
    c.beginPath(); c.moveTo(-hs, -hs); c.lineTo(-hs + .24, -hs); c.lineTo(-hs, -hs + .21); c.closePath(); c.fill();
    c.fillStyle = "rgba(210,246,255,.55)";
    c.beginPath(); c.moveTo(hs, -hs); c.lineTo(hs - .19, -hs); c.lineTo(hs, -hs + .22); c.closePath(); c.fill();
    c.fillStyle = "rgba(210,246,255,.5)";
    c.beginPath(); c.moveTo(-hs, hs); c.lineTo(-hs + .21, hs); c.lineTo(-hs, hs - .18); c.closePath(); c.fill();
    c.fillStyle = "rgba(240,253,255,.62)";
    c.beginPath(); c.moveTo(hs, hs); c.lineTo(hs - .24, hs); c.lineTo(hs, hs - .21); c.closePath(); c.fill();

    c.strokeStyle = "rgba(255,255,255,.88)"; c.lineWidth = .019;
    c.beginPath();
    c.moveTo(hs - .03, -.18); c.lineTo(hs - .13, -.12); c.lineTo(hs - .19, -.17);
    c.moveTo(hs - .13, -.12); c.lineTo(hs - .11, -.05);
    c.moveTo(-hs + .03, .15); c.lineTo(-hs + .12, .1); c.lineTo(-hs + .16, .16);
    c.stroke();
    c.restore();

    c.strokeStyle = "rgba(242,253,255,.94)"; c.lineWidth = .034;
    c.beginPath(); c.roundRect(-hs + .026, -hs + .026, s - .052, s - .052, r - .02); c.stroke();

    c.strokeStyle = "#2782bd"; c.lineWidth = .042;
    c.beginPath(); c.roundRect(-hs, -hs, s, s, r); c.stroke();

    drawStar(c, -.285, -.275, 4, .09, .028, "#fff");
    drawStar(c, .29, .27, 4, .07, .022, "rgba(255,255,255,.95)");

    c.restore();
  }

  function drawKennel(c, cellX, cellY, size, hp = 1) {
    c.save();
    c.translate(cellX * size + size / 2, cellY * size + size / 2);
    c.scale(size, size);
    c.lineJoin = "round";
    c.lineCap = "round";

    c.fillStyle = "rgba(69,43,20,.26)";
    c.beginPath(); c.roundRect(-.41, -.32, .82, .77, .13); c.fill();

    c.fillStyle = "#5d3214";
    c.beginPath(); c.roundRect(-.41, -.37, .82, .78, .12); c.fill();
    c.strokeStyle = "#3d1e0a"; c.lineWidth = .036; c.stroke();

    const frameGrad = c.createLinearGradient(0, -.41, 0, .35);
    frameGrad.addColorStop(0, "#e3a966");
    frameGrad.addColorStop(.45, "#c48241");
    frameGrad.addColorStop(1, "#9a5d29");
    c.fillStyle = frameGrad;
    c.beginPath(); c.roundRect(-.41, -.41, .82, .75, .12); c.fill();
    c.strokeStyle = "#47240d"; c.lineWidth = .036; c.stroke();

    c.strokeStyle = "rgba(255,238,200,.65)"; c.lineWidth = .026;
    c.beginPath(); c.moveTo(-.29, -.378); c.lineTo(.29, -.378); c.stroke();

    const ix = -.295, iy = -.3, iw = .59, ih = .525;
    c.save();
    c.beginPath(); c.roundRect(ix, iy, iw, ih, .055); c.clip();

    const innerGrad = c.createLinearGradient(0, iy, 0, iy + ih);
    innerGrad.addColorStop(0, "#8c5223");
    innerGrad.addColorStop(.5, "#a36532");
    innerGrad.addColorStop(1, "#7c461c");
    c.fillStyle = innerGrad;
    c.fillRect(ix, iy, iw, ih);

    for (const py of [iy + ih / 3, iy + (ih * 2) / 3]) {
      c.strokeStyle = "#4e290f"; c.lineWidth = .028;
      c.beginPath(); c.moveTo(ix, py); c.lineTo(ix + iw, py); c.stroke();
      c.strokeStyle = "rgba(245,198,136,.34)"; c.lineWidth = .014;
      c.beginPath(); c.moveTo(ix, py + .022); c.lineTo(ix + iw, py + .022); c.stroke();
    }

    c.strokeStyle = "rgba(75,38,12,.22)"; c.lineWidth = .013;
    c.beginPath();
    c.moveTo(ix + .05, iy + .08); c.quadraticCurveTo(.02, iy + .055, ix + iw - .06, iy + .095);
    c.moveTo(ix + .04, iy + .27); c.quadraticCurveTo(-.08, iy + .295, ix + iw - .08, iy + .245);
    c.moveTo(ix + .08, iy + .44); c.quadraticCurveTo(.06, iy + .41, ix + iw - .05, iy + .46);
    c.stroke();

    c.save();
    c.translate(0, iy + ih / 2);
    c.rotate(-.72);
    c.fillStyle = "rgba(55,27,9,.32)";
    c.fillRect(-.44, -.045, .88, .125);
    const braceGrad = c.createLinearGradient(0, -.065, 0, .065);
    braceGrad.addColorStop(0, "#dda15f");
    braceGrad.addColorStop(1, "#ad6d33");
    c.fillStyle = braceGrad;
    c.fillRect(-.44, -.068, .88, .125);
    c.strokeStyle = "#4a260e"; c.lineWidth = .026;
    c.strokeRect(-.44, -.068, .88, .125);
    c.strokeStyle = "rgba(255,235,195,.45)"; c.lineWidth = .014;
    c.beginPath(); c.moveTo(-.4, -.044); c.lineTo(.4, -.044); c.stroke();
    c.restore();

    c.strokeStyle = "rgba(55,25,8,.42)"; c.lineWidth = .042;
    c.beginPath(); c.moveTo(ix, iy + .015); c.lineTo(ix + iw, iy + .015); c.stroke();
    c.restore();

    c.strokeStyle = "#4a260e"; c.lineWidth = .03;
    c.beginPath(); c.roundRect(ix, iy, iw, ih, .055); c.stroke();

    if (hp <= 1) {
      c.strokeStyle = "#381a08"; c.lineWidth = .025;
      c.beginPath();
      c.moveTo(-.39, -.2); c.lineTo(-.24, -.12); c.lineTo(-.2, -.02);
      c.moveTo(.37, .08); c.lineTo(.26, .12); c.lineTo(.21, .22);
      c.stroke();
      c.strokeStyle = "rgba(255,222,175,.38)"; c.lineWidth = .011;
      c.beginPath();
      c.moveTo(-.38, -.18); c.lineTo(-.23, -.1);
      c.moveTo(.36, .1); c.lineTo(.25, .14);
      c.stroke();
    }

    const nails = [[-.352, -.355], [.352, -.355], [-.352, .282], [.352, .282]];
    for (const [nx, ny] of nails) {
      c.fillStyle = "#452714"; c.beginPath(); c.arc(nx, ny, .033, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#9b8c80"; c.beginPath(); c.arc(nx, ny, .022, 0, Math.PI * 2); c.fill();
      c.fillStyle = "rgba(255,255,255,.72)"; c.beginPath(); c.arc(nx - .007, ny - .007, .008, 0, Math.PI * 2); c.fill();
    }

    if (hp >= 2) {
      for (const sx of [-.42, .32]) {
        c.fillStyle = "#8a96a3"; c.strokeStyle = "#353d47"; c.lineWidth = .022;
        c.beginPath(); c.roundRect(sx, -.075, .1, .085, .022); c.fill(); c.stroke();
        c.fillStyle = "#dce4ec"; c.beginPath(); c.arc(sx + .05, -.032, .014, 0, Math.PI * 2); c.fill();
      }
    }
    if (hp >= 3) {
      for (const sy of [-.425, .255]) {
        c.fillStyle = "#7c8896"; c.strokeStyle = "#2d3540"; c.lineWidth = .022;
        c.beginPath(); c.roundRect(-.09, sy, .18, .085, .022); c.fill(); c.stroke();
        c.fillStyle = "#dce4ec";
        c.beginPath(); c.arc(-.045, sy + .042, .013, 0, Math.PI * 2); c.arc(.045, sy + .042, .013, 0, Math.PI * 2); c.fill();
      }
    }

    c.fillStyle = "#4a250e";
    c.beginPath(); c.arc(0, -.035, .175, 0, Math.PI * 2); c.fill();
    c.fillStyle = hp >= 3 ? "#ff6847" : hp >= 2 ? "#ffbe4d" : "#fff2cf";
    c.beginPath(); c.arc(0, -.035, .146, 0, Math.PI * 2); c.fill();

    c.save();
    c.scale(1 / size, 1 / size);
    c.fillStyle = hp >= 3 ? "#fff" : hp >= 2 ? "#5a2a08" : "#6a3712";
    c.font = `900 ${Math.round(size * .25)}px system-ui,-apple-system,sans-serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(String(hp), 0, -size * .025);
    c.restore();

    c.restore();
  }

  function traceStripeArrow(c) {
    c.beginPath();
    c.moveTo(-.44, 0);
    c.lineTo(-.18, -.185);
    c.lineTo(-.18, -.072);
    c.lineTo(.18, -.072);
    c.lineTo(.18, -.185);
    c.lineTo(.44, 0);
    c.lineTo(.18, .185);
    c.lineTo(.18, .072);
    c.lineTo(-.18, .072);
    c.lineTo(-.18, .185);
    c.closePath();
  }

  function overlay(c, kind, x, y, s) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    if (kind === "stripeH" || kind === "stripeV") {
      if (kind === "stripeV") c.rotate(Math.PI / 2);
      c.lineCap = "round";
      c.lineJoin = "round";

      // 1. Тёмный контрастный контур и мягкая тень вокруг всей стрелки (включая наконечники)
      traceStripeArrow(c);
      c.shadowColor = "rgba(30,16,46,.48)";
      c.shadowBlur = Math.max(2, s * .08);
      c.shadowOffsetY = Math.max(1, s * .04);
      c.strokeStyle = "#261638";
      c.lineWidth = .095;
      c.stroke();

      // 2. Яркая золотисто-оранжевая заливка
      c.shadowBlur = 0;
      c.shadowOffsetY = 0;
      const g = c.createLinearGradient(0, -.185, 0, .185);
      g.addColorStop(0, "#fff9c4");
      g.addColorStop(.45, "#ffd633");
      g.addColorStop(1, "#ff8c1a");
      c.fillStyle = g;
      c.fill();

      // 3. Глянцевый блик вдоль верхней части стрелки
      c.strokeStyle = "rgba(255,255,255,.88)";
      c.lineWidth = .034;
      c.beginPath();
      c.moveTo(-.22, -.026);
      c.lineTo(.22, -.026);
      c.stroke();

      c.fillStyle = "rgba(255,255,255,.72)";
      c.beginPath();
      c.moveTo(-.36, -.018);
      c.lineTo(-.21, -.12);
      c.lineTo(-.21, -.055);
      c.closePath();
      c.fill();

      c.beginPath();
      c.moveTo(.36, -.018);
      c.lineTo(.21, -.12);
      c.lineTo(.21, -.055);
      c.closePath();
      c.fill();
    }
    if (kind === "bomb") {
      c.fillStyle = "rgba(255,255,255,.92)";
      c.beginPath(); c.arc(0, .1, .325, 0, Math.PI * 2); c.fill();
      c.save();
      c.translate(.04, -.19); c.rotate(.18);
      c.fillStyle = "#181322"; c.beginPath(); c.roundRect(-.095, -.075, .19, .13, .035); c.fill();
      c.fillStyle = "#6c6482"; c.beginPath(); c.roundRect(-.07, -.05, .14, .08, .025); c.fill();
      c.restore();
      c.lineCap = "round";
      c.strokeStyle = "#181322"; c.lineWidth = .09;
      c.beginPath(); c.moveTo(.06, -.24); c.quadraticCurveTo(.12, -.38, .24, -.33); c.stroke();
      c.strokeStyle = "#ffe1a8"; c.lineWidth = .04;
      c.beginPath(); c.moveTo(.06, -.24); c.quadraticCurveTo(.12, -.38, .24, -.33); c.stroke();
      const g = c.createRadialGradient(-.1, -.02, .03, 0, .1, .29);
      g.addColorStop(0, "#766f8f");
      g.addColorStop(.4, "#363047");
      g.addColorStop(1, "#16121f");
      c.fillStyle = g;
      c.beginPath(); c.arc(0, .1, .275, 0, Math.PI * 2); c.fill();
      c.strokeStyle = "#120e1a"; c.lineWidth = .032; c.stroke();
      c.fillStyle = "rgba(255,255,255,.78)";
      c.beginPath(); c.ellipse(-.1, -.01, .075, .04, -.65, 0, Math.PI * 2); c.fill();
      c.fillStyle = "rgba(255,255,255,.45)";
      c.beginPath(); c.arc(-.02, -.07, .022, 0, Math.PI * 2); c.fill();
      drawStar(c, .25, -.33, 8, .165, .075, "rgba(255,255,255,.85)");
      drawStar(c, .25, -.33, 8, .14, .062, "#ff4d2e");
      drawStar(c, .25, -.33, 6, .082, .036, "#fff066");
    }
    if (kind === "rainbow") {
      c.fillStyle = "rgba(255,255,255,.95)";
      c.beginPath(); c.arc(0, 0, .46, 0, Math.PI * 2); c.fill();
      const ring = ["#ff3b5c", "#ff8c1a", "#ffd60a", "#2ee68a", "#1cc8ff", "#9b5cff"];
      const seg = (Math.PI * 2) / ring.length;
      c.lineWidth = .09; c.lineCap = "butt";
      for (let i = 0; i < ring.length; i++) {
        c.strokeStyle = ring[i];
        c.beginPath();
        c.arc(0, 0, .375, i * seg - Math.PI / 2 - .03, (i + 1) * seg - Math.PI / 2 + .03);
        c.stroke();
      }
      const bg = c.createRadialGradient(-.08, -.1, .02, 0, 0, .34);
      bg.addColorStop(0, "#4b2b7f");
      bg.addColorStop(.55, "#2a164d");
      bg.addColorStop(1, "#150a28");
      c.fillStyle = bg;
      c.beginPath(); c.arc(0, 0, .335, 0, Math.PI * 2); c.fill();
      c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = .014; c.stroke();
      const padGrad = c.createLinearGradient(-.15, .12, .15, -.06);
      padGrad.addColorStop(0, "#ff4d6d");
      padGrad.addColorStop(.28, "#ff9e1b");
      padGrad.addColorStop(.52, "#ffe600");
      padGrad.addColorStop(.76, "#2ee68a");
      padGrad.addColorStop(1, "#29b6ff");
      c.fillStyle = padGrad;
      c.beginPath();
      c.moveTo(0, -.022);
      c.bezierCurveTo(.076, -.05, .155, .025, .145, .1);
      c.bezierCurveTo(.135, .175, .068, .185, 0, .158);
      c.bezierCurveTo(-.068, .185, -.135, .175, -.145, .1);
      c.bezierCurveTo(-.155, .025, -.076, -.05, 0, -.022);
      c.closePath();
      c.fill();
      c.strokeStyle = "rgba(255,255,255,.88)"; c.lineWidth = .014; c.stroke();
      c.fillStyle = "rgba(255,255,255,.45)";
      c.beginPath(); c.ellipse(-.046, .055, .044, .019, -.45, 0, Math.PI * 2); c.fill();
      const toes = [
        [-.192, -.065, .044, .06, -.55, "#ff4d6d"],
        [-.072, -.152, .047, .064, -.18, "#ffd60a"],
        [.072, -.152, .047, .064, .18, "#2ee68a"],
        [.192, -.065, .044, .06, .55, "#29b6ff"]
      ];
      for (const [tx, ty, rx, ry, rot, col] of toes) {
        c.save(); c.translate(tx, ty); c.rotate(rot);
        c.fillStyle = col;
        c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); c.fill();
        c.strokeStyle = "rgba(255,255,255,.88)"; c.lineWidth = .013; c.stroke();
        c.fillStyle = "rgba(255,255,255,.65)";
        c.beginPath(); c.ellipse(-rx * .26, -ry * .3, rx * .28, ry * .18, -.3, 0, Math.PI * 2); c.fill();
        c.restore();
      }
      drawStar(c, -.35, -.28, 4, .115, .038, "#fff");
      drawStar(c, -.35, -.28, 4, .068, .022, "#ffe666");
      drawStar(c, .36, -.22, 4, .09, .03, "#fff");
      drawStar(c, .32, .3, 4, .078, .026, "#fff066");
    }
    c.restore();
  }

  function build(size = lastBuildSize) {
    lastBuildSize = size || 128;
    cache.length = 0;
    iconCache = {};
    for (let i = 0; i < 6; i++) {
      const cv = document.createElement("canvas");
      cv.width = cv.height = lastBuildSize;
      dog(cv.getContext("2d"), i, lastBuildSize / 2, lastBuildSize / 2, lastBuildSize * .88, currentAccessory);
      cache.push(cv);
    }
  }

  function setAccessory(acc) {
    const next = VALID_ACCESSORIES.has(acc) ? acc : "none";
    if (next === currentAccessory && cache.length) return;
    currentAccessory = next;
    build(lastBuildSize);
  }

  function iconUrl(kind, type = 0) {
    if (!cache.length) build();
    const key = kind === "dog" ? `dog_${type}` : kind === "accessory" ? `acc_${type}` : kind;
    if (iconCache[key]) return iconCache[key];
    let url = "";

    if (kind === "dog") {
      const cv = cache[type];
      url = cv ? cv.toDataURL("image/png") : "";
    } else if (kind === "accessory") {
      const acc = VALID_ACCESSORIES.has(type) ? type : "none";
      const cv = document.createElement("canvas");
      cv.width = cv.height = 96;
      dog(cv.getContext("2d"), 0, 48, 48, 84, acc);
      url = cv.toDataURL("image/png");
    } else if (kind === "bone") {
      const cv = document.createElement("canvas"); cv.width = cv.height = 96;
      const c = cv.getContext("2d");
      c.fillStyle = "#d4edc4"; round(c, 4, 4, 88, 88, 22);
      drawBone(c, 48, 48, 82, -.4);
      url = cv.toDataURL("image/png");
    } else if (kind === "dirt") {
      const cv = document.createElement("canvas"); cv.width = cv.height = 96;
      const c = cv.getContext("2d");
      c.fillStyle = "#d4edc4"; round(c, 4, 4, 88, 88, 22);
      c.fillStyle = "rgba(130,82,42,.24)";
      c.beginPath(); c.ellipse(49, 53, 31, 26, -.2, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(20, 30, 5, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(76, 70, 4.5, 0, Math.PI * 2); c.fill();
      drawPawPrint(c, 48, 49, 78, -.18, true);
      url = cv.toDataURL("image/png");
    } else if (kind === "score") {
      const cv = document.createElement("canvas"); cv.width = cv.height = 96;
      const c = cv.getContext("2d");
      c.fillStyle = "#d4edc4"; round(c, 4, 4, 88, 88, 22);
      drawStar(c, 48, 50, 5, 34, 15, "#a36818");
      drawStar(c, 48, 48, 5, 31, 13.5, "#ffd64a");
      drawStar(c, 48, 46, 5, 18, 7.5, "#fff5b8");
      url = cv.toDataURL("image/png");
    } else if (kind === "stripe" || kind === "bomb" || kind === "rainbow") {
      const cv = document.createElement("canvas"); cv.width = cv.height = 96;
      const c = cv.getContext("2d");
      c.fillStyle = "#d4edc4"; round(c, 4, 4, 88, 88, 22);
      const breed = kind === "stripe" ? 0 : kind === "bomb" ? 4 : 1;
      c.drawImage(cache[breed], 10, 10, 76, 76);
      overlay(c, kind === "stripe" ? "stripeH" : kind, 48, 48, 62);
      url = cv.toDataURL("image/png");
    }

    iconCache[key] = url;
    return url;
  }

  window.Sprites = {
    colors: COLORS,
    build,
    setAccessory,
    getAccessory: () => currentAccessory,
    iconUrl,
    blink: drawBlink,
    draw(c, type, x, y, size, scale = 1, special = 0) {
      if (!cache.length) build();
      const s = size * scale;
      c.drawImage(cache[type], x - s / 2, y - s / 2, s, s);
      if (special) {
        const kind = special === 1 ? "stripeH" : special === 4 ? "stripeV" : special === 2 ? "bomb" : "rainbow";
        overlay(c, kind, x, y, s * .8);
      }
    },
    obstacle(c, cellX, cellY, size, kind, hp = 1) {
      if (kind === "ice") { drawIce(c, cellX, cellY, size); return; }
      if (kind === "kennel") { drawKennel(c, cellX, cellY, size, hp); return; }
      if (kind === "dirt") { drawDirt(c, cellX, cellY, size); return; }
    },
    bone: drawBone
  };
})();