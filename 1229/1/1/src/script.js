



/* style_home.css */
body {
    font-family: Arial, sans-serif;
    background-color: #E3CBBA; /* 淺藍色背景 */
    color: #333;
    line-height: 1.6;
    margin: 0;
    padding: 0;
    text-align: center;
}

header {
    background-color:#34495e; /*淺咖啡標題 */
    color: white;
    padding: 20px 0;
}

nav {
    background-color: #556b2f; /* 下深咖啡色 */
    padding: 10px 0;
}

nav ul {
    list-style-type: none;
    padding: 0;
    margin: 0;
    display: flex;
    justify-content: center;
}

nav li {
    margin: 0 15px;
}

nav a {
    text-decoration: none;
    color: white;
    font-weight: bold;
    padding: 5px 10px;
    border-radius: 5px;
    transition: background-color 0.3s;
}

nav a:hover {
    background-color: white;
}

main {
    padding: 20px;
    max-width: 900px;
    margin: 20px auto;
    background-color: white;
    box-shadow: 0 0 10px rgba(0,0,0,0.1);
    border-radius: 8px;
}

footer {
    background-color: #333;
    color: white;
    text-align: center;
    padding: 10px 0;
    position: fixed;
    width: 100%;
    bottom: 0;
}
