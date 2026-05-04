def f(x):
    return x**3 - 2*x - 5
def bisection_method(a, b, tol, max_iter):
    if f(a) * f(b) >= 0:
        print("Bisection method fails. f(a) and f(b) should have opposite signs.")
        return None

    for i in range(max_iter):
        c = (a + b) / 2  # Midpoint
        if f(c) == 0:  # Found exact root
            return c
        elif f(a) * f(c) < 0:  # Root is in [a, c]
            b = c
        else:  # Root is in [c, b]
            a = c

        if abs(f(c)) < tol:  # Check for convergence
            return c

    print("Bisection method did not converge within the maximum number of iterations.")
    return None