createCanvas(400, 200);

circle(80, 100, 50);                                     // numbers: white fill, black outline (the current style)
circle({ x: 200, y: 100, r: 50 }, { stroke: "red" });    // an object: a red outline, this circle only
circle(320, 100, 50, { fill: "gold", stroke: false });   // numbers + options: gold, no outline