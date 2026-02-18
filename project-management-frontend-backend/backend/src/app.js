// import express from "express";
// import cors from "cors";

// const app = express();

// // Basic Configuration
// app.use(express.json({limit:"16kb"}));
// app.use(express.urlencoded({extended:true,limit:"16kb"}));
// app.use(express.static("public"));
// app.use(cookieParser())

// // cors configuration
// app.use(cors({
//     origin:process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
//     credentials:true,
//     methods:["GET","POST","PUT","PATCH","DELETE","OPTIONS"],
//     allowedHeaders:["Content-Type","Authorization"],
// }))
// // import the routes

// import healthCheckRouter  from "./routes/healthcheck.routes.js";
// import authRouter from "./routes/auth.routes.js";
// import { ApiError } from "./utils/api-error.js";
// import cookieParser from "cookie-parser";

// // CORS Middleware
// app.use((req, res, next) => {
//   res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
//   res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
//   res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
//   res.header('Access-Control-Allow-Credentials', 'true');
  
//   if (req.method === 'OPTIONS') {
//     return res.sendStatus(200);
//   }
//   next();
// });


// app.use("/api/v1/healthcheck",healthCheckRouter)
// app.use("/api/v1/auth",authRouter)


// app.get("/",(req,res) => {
//     res.send('Homepage')
// })

// app.use((err, req, res, next) => {
//   // If error is instance of ApiError
//   if (err instanceof ApiError) {
//     return res.status(err.statusCode).json({
//       statusCode: err.statusCode,
//       success: err.success,
//       message: err.message,
//       errors: err.errors,
//       data: err.data,
//     });
//   }

//   // Fallback for unknown errors
//   return res.status(500).json({
//     statusCode: 500,
//     success: false,
//     message: err.message || "Internal Server Error",
//   });
// });


// export default app;






import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
dotenv.config();


const app = express();

// CORS configuration - MUST BE FIRST
const allowedOrigins = process.env.CORS_ORIGIN 
    ? process.env.CORS_ORIGIN.split(",").map(origin => origin.trim())
    : ["http://localhost:5173", "http://localhost:5174"];

app.use(cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
}));

// Basic Configuration - AFTER CORS
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(cookieParser());
app.use(express.static("public"));

// Import the routes
import healthCheckRouter from "./routes/healthcheck.routes.js";
import authRouter from "./routes/auth.routes.js";
import { ApiError } from "./utils/api-error.js";

// Register routes
app.use("/api/v1/healthcheck", healthCheckRouter);
app.use("/api/v1/auth", authRouter);

app.get("/", (req, res) => {
    res.send('Homepage');
});

// Error handling middleware
app.use((err, req, res, next) => {
    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({
            statusCode: err.statusCode,
            success: err.success,
            message: err.message,
            errors: err.errors,
            data: err.data,
        });
    }

    return res.status(500).json({
        statusCode: 500,
        success: false,
        message: err.message || "Internal Server Error",
    });
});

export default app;