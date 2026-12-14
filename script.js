//your JS code here. If required.
:root {
    background-color: rgb(135, 206, 235);
}

body {
    font-family: Arial, sans-serif;
}

article p:first-child {
    color: white;
    background-color: black;
}

article p:nth-child(2) {
    color: black;
}

article p:last-child {
    color: red;
}

li {
    background-color: gray;
    width: 50%;
    padding: 10px;
}

li:nth-child(odd) {
    background-color: white;
}

li:first-child,
li:last-child {
    font-size: 22px;
}

/* Keep this after the odd rule so pink overrides white */
li:nth-last-child(3) {
    background-color: pink;
}