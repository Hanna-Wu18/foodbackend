import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import { errorHandler } from "./middlewares/errorHandle.js";
const app = express();

// middleware
app.use(cors());
app.use(express.json());

// routes
app.use("/api", userRoutes);

// error handler
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});




// // src/index.ts
// import express from "express";
// import bodyParser from "body-parser";
// import cors from "cors";
// import authRoutes from "./routes/auth.js";

// const app = express();
// app.use(cors());
// app.use(bodyParser.json());

// // routes
// app.use("/api", authRoutes);

// const PORT = 3000;
// app.listen(PORT, () => {
//   console.log(`🚀 Server running at http://localhost:${PORT}`);
// });





//*********** */
// // 匯⼊套件及類型定義 (類別、介⾯) 
// import express from "express"; 
// // *** verbatimModuleSyntax 為 true 時，標⽰匯⼊類型 
// import type { Request, Response, NextFunction } from "express"; 
// // 截⼊環境變數設定檔 
// import "dotenv/config"; 
// // 建⽴伺服器主物件 
// const app = express(); 
// // 設定靜態內容資料夾 
// app.use(express.static("public")); 
// // 解析 JSON body 的中間件 
// app.use(express.json()); 
// // 解析 URL-encoded body 的中間件 
// app.use(express.urlencoded({ extended: true })); 
// // 網站根⺫錄⾴⾯ 
// app.get("/", (req: Request, res: Response) => { 
//   res.send("歡迎來到 Express + TS !"); 
// }); 
// const port = +(process.env.PORT || "3002"); 
// app.listen(port, () => { 
//   console.log(`Express + TS 啟動 http://localhost:${port}`); 
// }); 