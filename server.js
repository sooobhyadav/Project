1
2
3
4
5
6
7
8
9
10
11
12
13
14
15
16
17
18
19
20
21
22
23
24
25
26
27
28
29
30
31
32
33
34
35
36
37
38
39
40
41
42
43
44
45
46
47
48
49
50
51
52
53
54
55
56
57
58
59
60
61
62
63
64
65
66
67
68
69
70
71
72
73
74
75
var http = require("http");
var url = require("url");
const fs = require("fs");
let itemsJson = require("./items.json");

http
  .createServer(function (req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader(
      "Access-Control-Allow-Methods",
      "GET, POST, PUT, DELETE, OPTIONS"
    );
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    console.log("request.method = " + req.method);
    var parsed = url.parse(req.url, true);

    // ================== GET ==================
    if (req.method === "GET") {
      res.setHeader("Content-Type", "application/json");
      res.statusCode = 200;
      res.write(JSON.stringify(itemsJson));
      res.end();
      return;
    }

    // ================== PUT ==================
    if (req.method === "PUT") {
      var newItemName = parsed.query.newItemName;
      var newItemPrice = parsed.query.newItemPrice;

      if (!newItemName || !newItemPrice) {
        res.statusCode = 400;
        res.end("Invalid Input");
        return;
      }

      var newId = new Date(Date.now()).toISOString();
      const newItem = {
        id: newId,
        name: newItemName,
        price: Number(newItemPrice)
      };

      // Add to array
      itemsJson.push(newItem);

      // Save updated array to items.json
      fs.writeFile("./items.json", JSON.stringify(itemsJson, null, 2), (err) => {
        if (err) {
          console.log("Error writing file:", err);
          res.statusCode = 500;
          res.end("File Write Error");
          return;
        }

        console.log("items.json updated");
        res.statusCode = 200;
        res.end("Item Added Successfully");
      });

      return;
    }

    // ================== OPTIONS ==================
    if (req.method === "OPTIONS") {
      res.statusCode = 200;
      res.end();
      return;
    }
  })
  .listen(3000, function () {
    console.log("server started at port 3000");
  });