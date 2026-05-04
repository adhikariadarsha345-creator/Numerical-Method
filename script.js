
function f(a, b, c, x) {
    return a * x * x + b * x + c;
}

function bisection_method(a, b, c, lower, upper, tolerance) {
    let a1 = lower;
    let b1 = upper;

    if (f(a, b, c, a1) * f(a, b, c, b1) >= 0) {
        return "Invalid interval (no sign change)";
    }

    let mid;

    while ((b1 - a1) / 2 > tolerance) {
        mid = (a1 + b1) / 2;

        if (f(a, b, c, mid) === 0) return mid;

        if (f(a, b, c, a1) * f(a, b, c, mid) < 0) {
            b1 = mid;
        } else {
            a1 = mid;
        }
    }

    return (a1 + b1) / 2;
}

function findroot() {
    const a = parseFloat(document.getElementById("a").value);
    const b = parseFloat(document.getElementById("b").value);
    const c = parseFloat(document.getElementById("c").value);

    const lower = parseFloat(document.getElementById("lower_bound").value);
    const upper = parseFloat(document.getElementById("upper_bound").value);
    const tolerance = parseFloat(document.getElementById("tolerance").value);

    const root = bisection_method(a, b, c, lower, upper, tolerance);

    document.getElementById("result").innerText =
        `Root ≈ ${root}`;
}