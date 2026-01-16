import express from "express"
import cookieParser from "cookie-parser";
import multer from "multer"

//routes 
import cors from "cors";

//routes 
import { errorHandler } from "./middleware/errorhandler.js";
import authRoute from "./Api/auth/auth.routes.js"
import userRoute from "./Api/users/user.routes.js"
import patientRoute from "./Api/patients/patients.routes.js"
import doctorRoute from "./Api/doctors/doctors.routes.js"
import assigmentRoute from "./Api/assigment/assignments.routes.js"
import diagnosisRoute from "./Api/medical-record/diagnoses/diagnosis.routes.js"
import labRoute from "./Api/medical-record/lab-results/labresults.routes.js"
import appointmentRoute from "./Api/appointment/appointments.routes.js"
import allergyRoute from "./Api/allergy/allergy.route.js"
import emergencyRoute from "./Api/emergency-info/emergencyInfo.routes.js"
import adminRoute from "./Api/admin/admin.routes.js"








const app = express();

app.listen(8000, () => {
     console.log("listening to port number 8000")
})

app.get('/', (req, res) => {
     res.send("Backend is running! You can now verify the API is accessible.")
})

app.get('/ping', (req, res) => {
     res.json({ pong: true, time: new Date().toISOString() })
})



app.use(express.json());


// Debug Middleware: Log all requests
app.use((req, res, next) => {
     const start = Date.now();
     console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
     if (req.body && Object.keys(req.body).length > 0) console.log('Body:', req.body);

     res.on('finish', () => {
          const duration = Date.now() - start;
          console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} (${duration}ms)`);
     });
     next();
});

app.use(cors({
     origin: function (origin, callback) {
          // Allow all origins for dev/demo purposes
          callback(null, true)
     },
     credentials: true
}));
app.use(cookieParser());
app.use('/uploads', express.static('uploads'));

// Mount routes with /api/v1 prefix
app.use("/api/v1/emergency", emergencyRoute)
app.use("/api/v1/auth", authRoute)
app.use("/api/v1/admin", adminRoute) // New Admin Route
app.use("/api/v1", userRoute)
app.use("/api/v1", patientRoute)
app.use("/api/v1", doctorRoute)
app.use("/api/v1", assigmentRoute)
app.use("/api/v1", diagnosisRoute)
app.use("/api/v1", labRoute)
app.use("/api/v1", appointmentRoute)
app.use("/api/v1/allergy", allergyRoute)

app.use(errorHandler);