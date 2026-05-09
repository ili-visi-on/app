const { app, BrowserWindow } = require("electron");
const path = require("path");

const CreateWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    resizable: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  });
  win.loadURL("http://localhost:1234");
  //   win.loadFile("../application/dist/index.html");
};

app.whenReady().then(() => {
  CreateWindow();
});
