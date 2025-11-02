document.addEventListener('mousemove', function(event) {
    const pageX = event.pageX;
    const pageY = event.pageY;

    const clientX = event.clientX;
    const clientY = event.clientY;

    document.getElementById('x-coord').textContent = pageX;
    document.getElementById('y-coord').textContent = pageY;

    console.log(`Page Coords: X=${pageX}, Y=${pageY}`);
});    