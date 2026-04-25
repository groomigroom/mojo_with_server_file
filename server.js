const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.status(200);
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send("mojo의 서버입니다.");
});

app.get("/contacts", (req, res) => {
    // 사용자가 입력한 값은 req.query.name속성명 에 들어있습니다.
    const userName = req.query.result;

    res.status(200);
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');

    if (userName) {
        res.send(`접속하신 분은 ${userName}입니다.`);
    } else {
        res.send("입력된 이름이 없습니다.");
    }
});


app.listen(port, () => {
    console.log(`${port}번 포트에서 연결되었습니다.`);
});
