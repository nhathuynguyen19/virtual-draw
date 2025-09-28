const width_pixel = 6;
const viewport_screen_size = width_pixel * 100;
const btn_clr = document.getElementById("btn-clr");
const viewport_screen = document.getElementById("viewport-screen");
const formLine = document.getElementById("form-line");
const dataLine = {};
viewport_screen.style.width = viewport_screen_size + "px";
viewport_screen.style.height = viewport_screen_size + "px";
let points = [];

const bresLine = (xa, ya, xb, yb) => { // ham ve duong thang bresenham
    if (xa > xb) {
        [xa, xb] = [xb, xa];
        [ya, yb] = [yb, ya];
    }
    const result = [];
    let dx = xb - xa;
    let dy = yb - ya;
    let alpha = null;

    const addResult = (x, y, i, P) => {
        // console.log(i, P, x, y);
        if (alpha < -1) return result[result.push([y, -x, i, P]) - 1];
        else if (alpha < 0) return result[result.push([x, -y, i, P]) - 1]
        else if (alpha <= 1) return result[result.push([x, y, i, P]) - 1];
        else if (alpha > 1) return result[result.push([y, x, i, P]) - 1];
    };

    if (dx === 0) {
        for (let y = Math.min(ya, yb), i = 0; y <= Math.max(ya, yb); y++, i++) {
            addResult(xa, y, i, null);
        }
        return result;
    } else {
        alpha = dy / dx;
        if (alpha < -1) {
            [xa, ya] = [-ya, xa];
            [xb, yb] = [-yb, xb];
        } else if (alpha < 0) {
            ya = -ya;
            yb = -yb;
        } else if (alpha <= 1) {
        } else if (alpha > 1) {
            [xa, ya] = [ya, xa];
            [xb, yb] = [yb, xb];
        }
    }

    dx = xb - xa;
    dy = yb - ya;
    const const1 = 2 * dy;
    const const2 = 2 * (dy - dx);
    P = 2 * dy - dx;
    addResult(xa, ya, 0, P);

    for (let x = xa + 1, i = 1, y = ya; x <= xb; x++, i++) {
        if (P < 0) {
            P += const1;
            addResult(x, y, i, P);
        } else {
            y++;
            P += const2;
            addResult(x, y, i, P);
        }
    }
    return result;
};
const bresCircle = (xI, yI, R) => {
    let P = 3 - 2 * R;
    let x = 0;
    let y = R;
    const result = [];
    const addResult = (x, y, i, P) => {
        console.log(i, P, x, y);
        result.push([xI + y, yI + x, i, P]);
        result.push([xI + x, yI + y, i, P]);
        result.push([xI + x, yI - y, i, P]);
        result.push([xI + y, yI - x, i, P]);
        result.push([xI - y, yI - x, i, P]);
        result.push([xI - x, yI - y, i, P]);
        result.push([xI - x, yI + y, i, P]);
        result.push([xI - y, yI + x, i, P]);
    };

    addResult(x, y, 0, P);
    let i = 1;
    while (x < y) {
        if (P < 0) {
            P += 4 * x++ + 6;
        }
        else {
            P += 4 * (x++ - --y) + 10;
        }
        addResult(x, y, i, P);
        i++;
    }
    return result;
}
const drawGridViewport = () => { // ham ve luoi viewport
    for (let i = 0; i < 100; i++) {
        for (let j = 0; j < 100; j++) {
            const cell = document.createElement("div");
            cell.style.width = width_pixel + "px";
            cell.style.height = width_pixel + "px";
            if (i !== 0) {
                cell.style.borderTop = "1px solid lightgrey";
            } else {
                cell.style.borderTop = "1px solid";
            }
            if (j !== 0) {
                cell.style.borderLeft = "1px solid lightgrey";
            } else {
                cell.style.borderLeft = "1px solid";
            }

            if (i === 99) {
                cell.style.borderBottom = "1px solid";
            }
            if (j === 99) {
                cell.style.borderRight = "1px solid";
            }

            cell.style.position = "absolute";
            cell.style.left = j * width_pixel - 1 + "px";
            cell.style.top = i * width_pixel - 1 + "px";
            viewport_screen.appendChild(cell);
        }
    }
};
const drawPixel = (x, y, color) => {
    if (x < 0 || x >= 100 || y < 0 || y >= 100) return;
    const cell = viewport_screen.children[x + (y * 100)];
    cell.style.backgroundColor = color;
};


drawGridViewport();

// su kien submit form ve duong thang bresenham
formLine.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(formLine);
    formData.forEach((value, key) => dataLine[key] = value);
    points = bresLine(
        parseInt(dataLine.xa),
        parseInt(dataLine.ya),
        parseInt(dataLine.xb),
        parseInt(dataLine.yb)
    );
    points.forEach((point) => {
        drawPixel(point[0], point[1], "red");
    });
});

// su kien submit form ve duong tron bresenham
document.getElementById("form-circle-bresenham").addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = {};
    formData.forEach((value, key) => data[key] = value);
    points = bresCircle(
        parseInt(data.xI),
        parseInt(data.yI),
        parseInt(data.R)
    );
    points.forEach((point) => {
        drawPixel(point[0], point[1], "blue");
    });
});

btn_clr.addEventListener("click", () => {
    document.querySelectorAll("#viewport-screen > div").forEach(div => div.style.backgroundColor = "transparent");
});