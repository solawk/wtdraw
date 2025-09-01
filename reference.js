const referenceArray = [];
for (let i = 0; i < 3; i++)
{
    referenceArray.push({
        obj: null,
        size: 1,
        x: 0,
        y: 0,
        opacity: 0.5
    });
}

let currentReference = 0;

function setReference()
{
    setReferenceSrc(el("refUrl").value);
}

function setReferenceSize()
{
    referenceArray[currentReference].size = parseFloat(el("refSize").value);
}

function setReferenceX()
{
    referenceArray[currentReference].x = parseFloat(el("refShiftX").value);
}

function setReferenceY()
{
    referenceArray[currentReference].y = parseFloat(el("refShiftY").value);
}

function setReferenceOpacity()
{
    referenceArray[currentReference].opacity = parseFloat(el("refOpacityInput").value);
}

el("refFile").onchange = () =>
{
    setReferenceSrc(window.URL.createObjectURL(el("refFile").files[0]));
};

function setReferenceSrc(url)
{
    const referenceUrl = url;
    referenceArray[currentReference].obj = new Image();
    referenceArray[currentReference].obj.src = referenceUrl;
}

function setReferenceMenu()
{
    el("nextRefButton").innerHTML = (currentReference + 1) + "/3 >";
    if (referenceArray[currentReference].obj != null && typeof referenceArray[currentReference].obj.src != "undefined") 
    {
        el("refUrl").value = referenceArray[currentReference].obj.src;
    }
    else
    {
        el("refUrl").value = "";
    }
    el("refSize").value = referenceArray[currentReference].size;
    el("refShiftX").value = referenceArray[currentReference].x;
    el("refShiftY").value = referenceArray[currentReference].y;
    el("refOpacityInput").value = referenceArray[currentReference].opacity;
}

/*function calc()
{
    const canv = document.createElement("canvas");

    const w = referenceArray[currentReference].obj.width;
    const h = referenceArray[currentReference].obj.height;
    const pixels = w * h;

    canv.width = w;
    canv.height = h;
    const canvctx = canv.getContext("2d");
    canvctx.drawImage(referenceArray[currentReference].obj, 0, 0);
    const data = canvctx.getImageData(0, 0, canv.width, canv.height);
    const brightnesses = [];

    for (let i = 0; i < pixels; i++)
    {
        brightnesses[i] = data.data[i * 4];
    }

    function addQuad(id, pos1, pos2, pos3, pos4)
    {
        const object =
            {
                name: lang.quad + id,
                type: "quad",
                pos1: pos1,
                pos2: pos2,
                pos3: pos3,
                pos4: pos4,
                selected: false
            };

        objects.set(id, object);
    }

    const decimation = 5.5;
    const size = 1 / h * decimation;
    let id = 100;
    const xS = -0.5 * (w/h);
    const yS = -0.5;
    const threshold = 10;

    for (let y = 0; y < h; y += decimation)
    {
        for (let x = 0; x < w; x += decimation)
        {
            const v = brightnesses[Math.floor(y) * w + Math.floor(x)];
            //if (v === 255) continue;
            if (v >= 255 - threshold) continue;
            const r = 1 - (v / 255);

            const x0 = xS + ((x + 0.5) / decimation) * size - (r * 0.5 * size);
            const y0 = yS + ((y + 0.5) / decimation) * size - (r * 0.5 * size);
            const x1 = xS + ((x + 0.5) / decimation) * size + (r * 0.5 * size);
            const y1 = yS + ((y + 0.5) / decimation) * size + (r * 0.5 * size);

            addQuad(id, {x: x0, y: y0}, {x: x1, y: y0}, {x: x1, y: y1}, {x: x0, y: y1});
            id++;
        }
    }

    console.log(id - 100);
}*/