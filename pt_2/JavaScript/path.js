function createFigureEightPoints() {
    const svg = d3.select("svg");
    const width = +svg.attr("width");
    const height = +svg.attr("height");

    const centerX = width / 2;
    const centerY = height / 2;

    const horizontalRadius = width * 0.23;
    const verticalRadius = height * 0.35;

    const step = 0.02;
    const points = [];

    for (let t = 0; t <= 2 * Math.PI; t += step) {
        const x = centerX + horizontalRadius * Math.sin(2 * t);
        const y = centerY - verticalRadius * Math.sin(t);

        points.push({ x, y });
    }

    points.push({
        x: centerX,
        y: centerY
    });

    return points;
}

const drawPath = () => {
    const points = createFigureEightPoints();
    const svg = d3.select("svg");

    const line = d3.line()
        .x((d) => d.x)
        .y((d) => d.y);

    const path = svg.append("path")
        .attr("d", line(points))
        .attr("stroke", "blue")
        .attr("stroke-width", 3)
        .attr("fill", "none");

    const width = +svg.attr("width");
    const height = +svg.attr("height");

    svg.append("circle")
        .attr("cx", width / 2)
        .attr("cy", height / 2)
        .attr("r", 6)
        .attr("fill", "#b22222")
        .attr("class", "path-center-dot");

    return path;
};

function transformAlong(path, finalScale, finalRotate) {
    const length = path.getTotalLength();

    return function() {
        return function(t) {
            const { x, y } = path.getPointAtLength(t * length);
            const currentScale = 1 + (finalScale - 1) * t;
            const currentRotate = finalRotate * t;

            return `translate(${x},${y}) scale(${currentScale}) rotate(${currentRotate})`;
        };
    };
}
