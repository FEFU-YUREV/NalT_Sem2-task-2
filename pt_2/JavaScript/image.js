function drawCar(svg) {
    const car = svg.append("g");

    car.style("stroke", "black")
        .style("stroke-width", 2);

    car.append("rect")
        .attr("x", -40)
        .attr("y", -10)
        .attr("width", 80)
        .attr("height", 20)
        .attr("fill", "red");

    car.append("rect")
        .attr("x", -15)
        .attr("y", -25)
        .attr("width", 30)
        .attr("height", 15)
        .attr("fill", "red");

    car.append("circle")
        .attr("cx", -25)
        .attr("cy", 12)
        .attr("r", 8)
        .attr("fill", "black");

    car.append("circle")
        .attr("cx", 25)
        .attr("cy", 12)
        .attr("r", 8)
        .attr("fill", "black");

    car.append("circle")
        .attr("cx", -34)
        .attr("cy", 0)
        .attr("r", 3)
        .attr("fill", "yellow");

    car.append("circle")
        .attr("cx", 34)
        .attr("cy", 0)
        .attr("r", 3)
        .attr("fill", "yellow");

    return car;
}
