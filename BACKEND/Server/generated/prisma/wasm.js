
Object.defineProperty(exports, "__esModule", { value: true });

const {
  PrismaClientKnownRequestError,
  PrismaClientUnknownRequestError,
  PrismaClientRustPanicError,
  PrismaClientInitializationError,
  PrismaClientValidationError,
  NotFoundError,
  getPrismaClient,
  sqltag,
  empty,
  join,
  raw,
  skip,
  Decimal,
  Debug,
  objectEnumValues,
  makeStrictEnum,
  Extensions,
  warnOnce,
  defineDmmfProperty,
  Public,
  getRuntime
} = require('./runtime/wasm.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = PrismaClientKnownRequestError;
Prisma.PrismaClientUnknownRequestError = PrismaClientUnknownRequestError
Prisma.PrismaClientRustPanicError = PrismaClientRustPanicError
Prisma.PrismaClientInitializationError = PrismaClientInitializationError
Prisma.PrismaClientValidationError = PrismaClientValidationError
Prisma.NotFoundError = NotFoundError
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = sqltag
Prisma.empty = empty
Prisma.join = join
Prisma.raw = raw
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = Extensions.getExtensionContext
Prisma.defineExtension = Extensions.defineExtension

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}





/**
 * Enums
 */
exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
});

exports.Prisma.UserScalarFieldEnum = {
  id: 'id',
  userName: 'userName',
  firstName: 'firstName',
  lastName: 'lastName',
  email: 'email',
  passwordHash: 'passwordHash',
  phone: 'phone',
  role: 'role',
  status: 'status',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  passwordResetToken: 'passwordResetToken',
  passwordResetExpires: 'passwordResetExpires'
};

exports.Prisma.PatientScalarFieldEnum = {
  id: 'id',
  upi: 'upi',
  userId: 'userId',
  dob: 'dob',
  gender: 'gender',
  address: 'address',
  qrToken: 'qrToken',
  insuranceStatus: 'insuranceStatus',
  createdAt: 'createdAt'
};

exports.Prisma.DoctorScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  specialization: 'specialization',
  licenseNo: 'licenseNo',
  doctorId: 'doctorId',
  bio: 'bio',
  createdAt: 'createdAt'
};

exports.Prisma.FacilityScalarFieldEnum = {
  id: 'id',
  name: 'name',
  facilityType: 'facilityType',
  region: 'region',
  email: 'email',
  locationAddress: 'locationAddress',
  contactPhone: 'contactPhone',
  licenseNumber: 'licenseNumber',
  createdAt: 'createdAt'
};

exports.Prisma.DoctorFacilityScalarFieldEnum = {
  id: 'id',
  doctorId: 'doctorId',
  facilityId: 'facilityId',
  schedule: 'schedule',
  status: 'status',
  joinedAt: 'joinedAt'
};

exports.Prisma.DiagnosisScalarFieldEnum = {
  id: 'id',
  patientId: 'patientId',
  doctorId: 'doctorId',
  facilityId: 'facilityId',
  diagnosisId: 'diagnosisId',
  createdAt: 'createdAt',
  symptoms: 'symptoms',
  disease_name: 'disease_name',
  medications: 'medications',
  suggestions: 'suggestions',
  conclusion: 'conclusion',
  severity: 'severity',
  emergencyVisibilty: 'emergencyVisibilty'
};

exports.Prisma.LabResultScalarFieldEnum = {
  id: 'id',
  patientId: 'patientId',
  doctorId: 'doctorId',
  facilityId: 'facilityId',
  createdById: 'createdById',
  filePath: 'filePath',
  resultType: 'resultType',
  labResultId: 'labResultId',
  status: 'status',
  createdAt: 'createdAt'
};

exports.Prisma.AppointmentScalarFieldEnum = {
  id: 'id',
  doctorId: 'doctorId',
  patientId: 'patientId',
  facilityId: 'facilityId',
  startTime: 'startTime',
  endTime: 'endTime',
  reason: 'reason',
  status: 'status'
};

exports.Prisma.EmergencyInfoScalarFieldEnum = {
  id: 'id',
  patientId: 'patientId',
  bloodType: 'bloodType',
  chronicDiseases: 'chronicDiseases',
  emergencyContactName: 'emergencyContactName',
  emergencyContactPhone: 'emergencyContactPhone',
  emergencyContactRelation: 'emergencyContactRelation',
  medicalDirectives: 'medicalDirectives',
  lastUpdatedAt: 'lastUpdatedAt',
  createdAt: 'createdAt'
};

exports.Prisma.AssignmentScalarFieldEnum = {
  id: 'id',
  doctorId: 'doctorId',
  patientId: 'patientId',
  assignedDate: 'assignedDate',
  facilityId: 'facilityId',
  assignedById: 'assignedById',
  status: 'status'
};

exports.Prisma.AdminScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  facilityId: 'facilityId',
  adminLevel: 'adminLevel',
  department: 'department'
};

exports.Prisma.AllergyScalarFieldEnum = {
  id: 'id',
  allergey: 'allergey',
  severity: 'severity',
  notes: 'notes',
  patientId: 'patientId'
};

exports.Prisma.ActivityLogScalarFieldEnum = {
  id: 'id',
  userId: 'userId',
  action: 'action',
  details: 'details',
  ipAddress: 'ipAddress',
  createdAt: 'createdAt'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.NullableJsonNullValueInput = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull
};

exports.Prisma.QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};

exports.Prisma.JsonNullValueFilter = {
  DbNull: Prisma.DbNull,
  JsonNull: Prisma.JsonNull,
  AnyNull: Prisma.AnyNull
};
exports.UserRole = exports.$Enums.UserRole = {
  ADMIN: 'ADMIN',
  DOCTOR: 'DOCTOR',
  PATIENT: 'PATIENT',
  FIRST_RESPONDER: 'FIRST_RESPONDER'
};

exports.Gender = exports.$Enums.Gender = {
  MALE: 'MALE',
  FEMALE: 'FEMALE',
  OTHER: 'OTHER'
};

exports.InsuranceStatus = exports.$Enums.InsuranceStatus = {
  INSURED: 'INSURED',
  UNINSURED: 'UNINSURED'
};

exports.FacilityType = exports.$Enums.FacilityType = {
  HOSPITAL: 'HOSPITAL',
  CLINIC: 'CLINIC',
  LAB: 'LAB',
  PHARMACY: 'PHARMACY'
};

exports.Severity = exports.$Enums.Severity = {
  MILD: 'MILD',
  MODERATE: 'MODERATE',
  SEVERE: 'SEVERE',
  CRITICAL: 'CRITICAL'
};

exports.LabResultStatus = exports.$Enums.LabResultStatus = {
  PENDING: 'PENDING',
  COMPLETED: 'COMPLETED',
  CRITICAL: 'CRITICAL'
};

exports.AppointmentStatus = exports.$Enums.AppointmentStatus = {
  SCHEDULED: 'SCHEDULED',
  CONFIRMED: 'CONFIRMED',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
  NO_SHOW: 'NO_SHOW'
};

exports.BloodType = exports.$Enums.BloodType = {
  A_POS: 'A_POS',
  A_NEG: 'A_NEG',
  B_POS: 'B_POS',
  B_NEG: 'B_NEG',
  AB_POS: 'AB_POS',
  AB_NEG: 'AB_NEG',
  O_POS: 'O_POS',
  O_NEG: 'O_NEG'
};

exports.AssignmentStatus = exports.$Enums.AssignmentStatus = {
  ACTIVE: 'ACTIVE',
  CANCELED: 'CANCELED'
};

exports.AdminLevel = exports.$Enums.AdminLevel = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  AdMIN: 'AdMIN'
};

exports.AllergySeverity = exports.$Enums.AllergySeverity = {
  MILD: 'MILD',
  SEVERE: 'SEVERE'
};

exports.Prisma.ModelName = {
  User: 'User',
  Patient: 'Patient',
  Doctor: 'Doctor',
  Facility: 'Facility',
  DoctorFacility: 'DoctorFacility',
  Diagnosis: 'Diagnosis',
  LabResult: 'LabResult',
  Appointment: 'Appointment',
  EmergencyInfo: 'EmergencyInfo',
  Assignment: 'Assignment',
  Admin: 'Admin',
  Allergy: 'Allergy',
  ActivityLog: 'ActivityLog'
};
/**
 * Create the Client
 */
const config = {
  "generator": {
    "name": "client",
    "provider": {
      "fromEnvVar": null,
      "value": "prisma-client-js"
    },
    "output": {
      "value": "C:\\Users\\hp\\Pictures\\Frontend\\health_net-main\\Server\\generated\\prisma",
      "fromEnvVar": null
    },
    "config": {
      "engineType": "library"
    },
    "binaryTargets": [
      {
        "fromEnvVar": null,
        "value": "windows",
        "native": true
      }
    ],
    "previewFeatures": [
      "driverAdapters"
    ],
    "sourceFilePath": "C:\\Users\\hp\\Pictures\\Frontend\\health_net-main\\Server\\prisma\\schema.prisma",
    "isCustomOutput": true
  },
  "relativeEnvPaths": {
    "rootEnvPath": null,
    "schemaEnvPath": "../../.env"
  },
  "relativePath": "../../prisma",
  "clientVersion": "5.22.0",
  "engineVersion": "605197351a3c8bdd595af2d2a9bc3025bca48ea2",
  "datasourceNames": [
    "db"
  ],
  "activeProvider": "postgresql",
  "inlineDatasources": {
    "db": {
      "url": {
        "fromEnvVar": "DATABASE_URL",
        "value": null
      }
    }
  },
  "inlineSchema": "// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\n// Looking for ways to speed up your queries, or scale easily with your serverless or edge functions?\n// Try Prisma Accelerate: https://pris.ly/cli/accelerate-init\n\ngenerator client {\n  provider        = \"prisma-client-js\"\n  output          = \"../generated/prisma\"\n  previewFeatures = [\"driverAdapters\"]\n}\n\ndatasource db {\n  provider = \"postgresql\"\n  url      = env(\"DATABASE_URL\")\n}\n\n// ENUMS\n\nenum UserRole {\n  ADMIN\n  DOCTOR\n  PATIENT\n  FIRST_RESPONDER\n}\n\nenum AppointmentStatus {\n  SCHEDULED\n  CONFIRMED\n  COMPLETED\n  CANCELLED\n  NO_SHOW\n}\n\nenum Gender {\n  MALE\n  FEMALE\n  OTHER\n}\n\nenum BloodType {\n  A_POS\n  A_NEG\n  B_POS\n  B_NEG\n  AB_POS\n  AB_NEG\n  O_POS\n  O_NEG\n}\n\nenum FacilityType {\n  HOSPITAL\n  CLINIC\n  LAB\n  PHARMACY\n}\n\nenum AdminLevel {\n  SUPER_ADMIN\n  AdMIN\n}\n\nenum InsuranceStatus {\n  INSURED\n  UNINSURED\n}\n\nenum AssignmentStatus {\n  ACTIVE\n  CANCELED\n}\n\nenum AllergySeverity {\n  MILD\n  SEVERE\n}\n\nenum LabResultStatus {\n  PENDING\n  COMPLETED\n  CRITICAL\n}\n\nenum Severity {\n  MILD\n  MODERATE\n  SEVERE\n  CRITICAL\n}\n\n// CORE USER\n\nmodel User {\n  id           Int      @id @default(autoincrement())\n  userName     String   @unique @map(\"user_name\")\n  firstName    String\n  lastName     String\n  email        String   @unique\n  passwordHash String   @map(\"password_hash\")\n  phone        String?\n  role         UserRole\n  status       String   @default(\"active\")\n  createdAt    DateTime @default(now()) @map(\"created_at\")\n  updatedAt    DateTime @updatedAt @map(\"updated_at\")\n\n  //Password resets\n  passwordResetToken   String?   @unique\n  passwordResetExpires DateTime?\n\n  patient      Patient?\n  doctor       Doctor?\n  admin        Admin?\n  labUploads   LabResult[]   @relation(\"LabUploader\")\n  activityLogs ActivityLog[]\n\n  @@map(\"users\")\n}\n\n// PATIENT\n\nmodel Patient {\n  id      Int       @id @default(autoincrement())\n  upi     String?   @unique @map(\"patient_code\") // Unique Patient Identifier \n  userId  Int       @unique @map(\"user_id\")\n  dob     DateTime?\n  gender  Gender?\n  address String?\n  qrToken String?   @unique @map(\"qr_token\") // For tokenized QR links [cite: 141]\n\n  insuranceStatus InsuranceStatus @default(UNINSURED) @map(\"insurance_status\")\n\n  createdAt     DateTime       @default(now()) @map(\"created_at\")\n  user          User           @relation(fields: [userId], references: [id])\n  diagnoses     Diagnosis[]\n  labResults    LabResult[]\n  appointments  Appointment[]\n  emergencyInfo EmergencyInfo?\n  assignments   Assignment[]\n  allergies     Allergy[]\n\n  @@map(\"patients\")\n}\n\n// DOCTOR\nmodel Doctor {\n  id             Int     @id @default(autoincrement())\n  userId         Int     @unique @map(\"user_id\")\n  specialization String?\n  licenseNo      String? @map(\"license_no\")\n  doctorId       String? @map(\"doctor_id\")\n  bio            String? @db.Text\n\n  createdAt DateTime @default(now()) @map(\"created_at\")\n\n  user User @relation(fields: [userId], references: [id])\n\n  doctorFacilities DoctorFacility[]\n  diagnoses        Diagnosis[]\n  appointments     Appointment[]\n  assignments      Assignment[]\n  labResults       LabResult[]\n\n  @@map(\"doctors\")\n}\n\n// FACILITY\nmodel Facility {\n  id              Int          @id @default(autoincrement())\n  name            String\n  facilityType    FacilityType @map(\"facility_type\")\n  region          String?\n  email           String?\n  locationAddress String?      @map(\"location_address\")\n  contactPhone    String?      @map(\"contact_phone\")\n  licenseNumber   String?      @map(\"license_number\")\n  createdAt       DateTime     @default(now()) @map(\"created_at\")\n\n  doctorFacilities DoctorFacility[]\n  diagnoses        Diagnosis[]\n  labResults       LabResult[]\n  appointments     Appointment[]\n  admins           Admin[]\n  assigments       Assignment[]\n\n  @@map(\"facilities\")\n}\n\n// DOCTOR ↔ FACILITY\n\nmodel DoctorFacility {\n  id         Int      @id @default(autoincrement())\n  doctorId   Int      @map(\"doctor_id\")\n  facilityId Int      @map(\"facility_id\")\n  schedule   Json?\n  status     String   @default(\"active\")\n  joinedAt   DateTime @default(now()) @map(\"joined_at\")\n\n  doctor   Doctor   @relation(fields: [doctorId], references: [id])\n  facility Facility @relation(fields: [facilityId], references: [id])\n\n  @@unique([doctorId, facilityId])\n  @@map(\"doctor_facilities\")\n}\n\n// MEDICAL RECORDS\n\nmodel Diagnosis {\n  id          Int     @id @default(autoincrement())\n  patientId   Int     @map(\"patient_id\")\n  doctorId    Int     @map(\"doctor_id\")\n  facilityId  Int     @map(\"facility_id\")\n  diagnosisId String? @map(\"diagnoses_id\")\n\n  createdAt DateTime @default(now()) @map(\"created_at\")\n\n  symptoms           String   @db.Text\n  disease_name       String   @map(\"disease_name\") @db.VarChar(200) // For search/filtering\n  medications        String   @db.Text\n  suggestions        String?  @db.Text\n  conclusion         String?  @db.Text\n  severity           Severity @default(MILD)\n  emergencyVisibilty Boolean  @default(false)\n\n  patient  Patient  @relation(fields: [patientId], references: [id])\n  doctor   Doctor   @relation(fields: [doctorId], references: [id])\n  facility Facility @relation(fields: [facilityId], references: [id])\n\n  @@map(\"diagnoses\")\n}\n\n//lab result \nmodel LabResult {\n  id          Int             @id @default(autoincrement())\n  patientId   Int             @map(\"patient_id\")\n  doctorId    Int?            @map(\"doctor_id\")\n  facilityId  Int             @map(\"facility_id\")\n  createdById Int             @map(\"created_by\") // Can be User with Role LAB_TECH or DOCTOR\n  filePath    String          @map(\"file_path\")\n  resultType  String?\n  labResultId String?         @map(\"lab_result_id\")\n  status      LabResultStatus @default(PENDING)\n  createdAt   DateTime        @default(now()) @map(\"created_at\")\n\n  patient   Patient  @relation(fields: [patientId], references: [id])\n  doctor    Doctor?  @relation(fields: [doctorId], references: [id])\n  facility  Facility @relation(fields: [facilityId], references: [id])\n  createdBy User     @relation(\"LabUploader\", fields: [createdById], references: [id])\n\n  @@index([patientId])\n  @@index([createdById])\n  @@map(\"lab_results\")\n}\n\n// APPOINTMENT\n\nmodel Appointment {\n  id         Int               @id @default(autoincrement())\n  doctorId   Int               @map(\"doctor_id\")\n  patientId  Int               @map(\"patient_id\")\n  facilityId Int               @map(\"facility_id\")\n  startTime  DateTime          @default(now()) @map(\"start_time\")\n  endTime    DateTime          @map(\"end_time\")\n  reason     String?\n  status     AppointmentStatus @default(SCHEDULED)\n\n  patient  Patient  @relation(fields: [patientId], references: [id])\n  doctor   Doctor   @relation(fields: [doctorId], references: [id])\n  facility Facility @relation(fields: [facilityId], references: [id])\n\n  @@map(\"appointments\")\n}\n\n// EMERGENCY INFO (QR SAFE) \n\nmodel EmergencyInfo {\n  id              Int        @id @default(autoincrement())\n  patientId       Int        @unique @map(\"patient_id\")\n  bloodType       BloodType? @map(\"blood_type\")\n  chronicDiseases String?    @map(\"chronic_diseases\") @db.Text\n\n  // Structured Contact Info\n  emergencyContactName     String? @map(\"emergency_contact_name\")\n  emergencyContactPhone    String? @map(\"emergency_contact_phone\")\n  emergencyContactRelation String? @map(\"emergency_contact_relation\")\n\n  medicalDirectives String? @map(\"medical_directives\") @db.Text // e.g., DNAR or specific wishes\n\n  lastUpdatedAt DateTime @updatedAt @map(\"last_updated_at\")\n  createdAt     DateTime @default(now()) @map(\"created_at\")\n\n  patient Patient @relation(fields: [patientId], references: [id])\n\n  @@map(\"emergency_info\")\n}\n\n// ASSIGNMENTS (Doctor ↔ Patient)\nmodel Assignment {\n  id           Int      @id @default(autoincrement())\n  doctorId     Int      @map(\"doctor_id\")\n  patientId    Int      @map(\"patient_id\")\n  assignedDate DateTime @default(now()) @map(\"assigned_date\")\n  facilityId   Int      @map(\"facility_id\")\n\n  assignedById Int              @map(\"assigned_by\")\n  assignedBy   Admin            @relation(fields: [assignedById], references: [id])\n  status       AssignmentStatus @default(ACTIVE)\n\n  doctor   Doctor   @relation(fields: [doctorId], references: [id])\n  patient  Patient  @relation(fields: [patientId], references: [id])\n  facility Facility @relation(fields: [facilityId], references: [id])\n\n  @@map(\"assignments\")\n}\n\n// ADMIN\n\nmodel Admin {\n  id         Int         @id @default(autoincrement())\n  userId     Int         @unique @map(\"user_id\")\n  facilityId Int         @map(\"facility_id\")\n  adminLevel AdminLevel? @map(\"admin_level\")\n  department String?\n\n  user        User         @relation(fields: [userId], references: [id])\n  facility    Facility     @relation(fields: [facilityId], references: [id])\n  assignments Assignment[]\n\n  @@map(\"admins\")\n}\n\nmodel Allergy {\n  id        Int             @id @default(autoincrement())\n  allergey  String\n  severity  AllergySeverity\n  notes     String?\n  patientId Int             @map(\"patient_id\")\n  patient   Patient         @relation(fields: [patientId], references: [id])\n\n  @@map(\"allergies\")\n}\n\nmodel ActivityLog {\n  id        Int      @id @default(autoincrement())\n  userId    Int?     @map(\"user_id\")\n  action    String // e.g., \"QR_SCAN\", \"LOGIN\", \"RECORD_VIEW\"\n  details   String?  @db.Text\n  ipAddress String?  @map(\"ip_address\")\n  createdAt DateTime @default(now()) @map(\"created_at\")\n\n  user User? @relation(fields: [userId], references: [id])\n\n  @@map(\"activity_logs\")\n}\n",
  "inlineSchemaHash": "03d1cf90b225319343102decd3c96000382156e0da527048d9aaf58287910c83",
  "copyEngine": true
}
config.dirname = '/'

config.runtimeDataModel = JSON.parse("{\"models\":{\"User\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"userName\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"user_name\"},{\"name\":\"firstName\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"lastName\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"passwordHash\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"password_hash\"},{\"name\":\"phone\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"role\",\"kind\":\"enum\",\"type\":\"UserRole\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"created_at\"},{\"name\":\"updatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"updated_at\"},{\"name\":\"passwordResetToken\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"passwordResetExpires\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"patient\",\"kind\":\"object\",\"type\":\"Patient\",\"relationName\":\"PatientToUser\"},{\"name\":\"doctor\",\"kind\":\"object\",\"type\":\"Doctor\",\"relationName\":\"DoctorToUser\"},{\"name\":\"admin\",\"kind\":\"object\",\"type\":\"Admin\",\"relationName\":\"AdminToUser\"},{\"name\":\"labUploads\",\"kind\":\"object\",\"type\":\"LabResult\",\"relationName\":\"LabUploader\"},{\"name\":\"activityLogs\",\"kind\":\"object\",\"type\":\"ActivityLog\",\"relationName\":\"ActivityLogToUser\"}],\"dbName\":\"users\"},\"Patient\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"upi\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"patient_code\"},{\"name\":\"userId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"user_id\"},{\"name\":\"dob\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"gender\",\"kind\":\"enum\",\"type\":\"Gender\"},{\"name\":\"address\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"qrToken\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"qr_token\"},{\"name\":\"insuranceStatus\",\"kind\":\"enum\",\"type\":\"InsuranceStatus\",\"dbName\":\"insurance_status\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"created_at\"},{\"name\":\"user\",\"kind\":\"object\",\"type\":\"User\",\"relationName\":\"PatientToUser\"},{\"name\":\"diagnoses\",\"kind\":\"object\",\"type\":\"Diagnosis\",\"relationName\":\"DiagnosisToPatient\"},{\"name\":\"labResults\",\"kind\":\"object\",\"type\":\"LabResult\",\"relationName\":\"LabResultToPatient\"},{\"name\":\"appointments\",\"kind\":\"object\",\"type\":\"Appointment\",\"relationName\":\"AppointmentToPatient\"},{\"name\":\"emergencyInfo\",\"kind\":\"object\",\"type\":\"EmergencyInfo\",\"relationName\":\"EmergencyInfoToPatient\"},{\"name\":\"assignments\",\"kind\":\"object\",\"type\":\"Assignment\",\"relationName\":\"AssignmentToPatient\"},{\"name\":\"allergies\",\"kind\":\"object\",\"type\":\"Allergy\",\"relationName\":\"AllergyToPatient\"}],\"dbName\":\"patients\"},\"Doctor\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"userId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"user_id\"},{\"name\":\"specialization\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"licenseNo\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"license_no\"},{\"name\":\"doctorId\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"doctor_id\"},{\"name\":\"bio\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"created_at\"},{\"name\":\"user\",\"kind\":\"object\",\"type\":\"User\",\"relationName\":\"DoctorToUser\"},{\"name\":\"doctorFacilities\",\"kind\":\"object\",\"type\":\"DoctorFacility\",\"relationName\":\"DoctorToDoctorFacility\"},{\"name\":\"diagnoses\",\"kind\":\"object\",\"type\":\"Diagnosis\",\"relationName\":\"DiagnosisToDoctor\"},{\"name\":\"appointments\",\"kind\":\"object\",\"type\":\"Appointment\",\"relationName\":\"AppointmentToDoctor\"},{\"name\":\"assignments\",\"kind\":\"object\",\"type\":\"Assignment\",\"relationName\":\"AssignmentToDoctor\"},{\"name\":\"labResults\",\"kind\":\"object\",\"type\":\"LabResult\",\"relationName\":\"DoctorToLabResult\"}],\"dbName\":\"doctors\"},\"Facility\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"name\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"facilityType\",\"kind\":\"enum\",\"type\":\"FacilityType\",\"dbName\":\"facility_type\"},{\"name\":\"region\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"locationAddress\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"location_address\"},{\"name\":\"contactPhone\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"contact_phone\"},{\"name\":\"licenseNumber\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"license_number\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"created_at\"},{\"name\":\"doctorFacilities\",\"kind\":\"object\",\"type\":\"DoctorFacility\",\"relationName\":\"DoctorFacilityToFacility\"},{\"name\":\"diagnoses\",\"kind\":\"object\",\"type\":\"Diagnosis\",\"relationName\":\"DiagnosisToFacility\"},{\"name\":\"labResults\",\"kind\":\"object\",\"type\":\"LabResult\",\"relationName\":\"FacilityToLabResult\"},{\"name\":\"appointments\",\"kind\":\"object\",\"type\":\"Appointment\",\"relationName\":\"AppointmentToFacility\"},{\"name\":\"admins\",\"kind\":\"object\",\"type\":\"Admin\",\"relationName\":\"AdminToFacility\"},{\"name\":\"assigments\",\"kind\":\"object\",\"type\":\"Assignment\",\"relationName\":\"AssignmentToFacility\"}],\"dbName\":\"facilities\"},\"DoctorFacility\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"doctorId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"doctor_id\"},{\"name\":\"facilityId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"facility_id\"},{\"name\":\"schedule\",\"kind\":\"scalar\",\"type\":\"Json\"},{\"name\":\"status\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"joinedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"joined_at\"},{\"name\":\"doctor\",\"kind\":\"object\",\"type\":\"Doctor\",\"relationName\":\"DoctorToDoctorFacility\"},{\"name\":\"facility\",\"kind\":\"object\",\"type\":\"Facility\",\"relationName\":\"DoctorFacilityToFacility\"}],\"dbName\":\"doctor_facilities\"},\"Diagnosis\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"patientId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"patient_id\"},{\"name\":\"doctorId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"doctor_id\"},{\"name\":\"facilityId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"facility_id\"},{\"name\":\"diagnosisId\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"diagnoses_id\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"created_at\"},{\"name\":\"symptoms\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"disease_name\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"disease_name\"},{\"name\":\"medications\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"suggestions\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"conclusion\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"severity\",\"kind\":\"enum\",\"type\":\"Severity\"},{\"name\":\"emergencyVisibilty\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"patient\",\"kind\":\"object\",\"type\":\"Patient\",\"relationName\":\"DiagnosisToPatient\"},{\"name\":\"doctor\",\"kind\":\"object\",\"type\":\"Doctor\",\"relationName\":\"DiagnosisToDoctor\"},{\"name\":\"facility\",\"kind\":\"object\",\"type\":\"Facility\",\"relationName\":\"DiagnosisToFacility\"}],\"dbName\":\"diagnoses\"},\"LabResult\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"patientId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"patient_id\"},{\"name\":\"doctorId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"doctor_id\"},{\"name\":\"facilityId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"facility_id\"},{\"name\":\"createdById\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"created_by\"},{\"name\":\"filePath\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"file_path\"},{\"name\":\"resultType\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"labResultId\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"lab_result_id\"},{\"name\":\"status\",\"kind\":\"enum\",\"type\":\"LabResultStatus\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"created_at\"},{\"name\":\"patient\",\"kind\":\"object\",\"type\":\"Patient\",\"relationName\":\"LabResultToPatient\"},{\"name\":\"doctor\",\"kind\":\"object\",\"type\":\"Doctor\",\"relationName\":\"DoctorToLabResult\"},{\"name\":\"facility\",\"kind\":\"object\",\"type\":\"Facility\",\"relationName\":\"FacilityToLabResult\"},{\"name\":\"createdBy\",\"kind\":\"object\",\"type\":\"User\",\"relationName\":\"LabUploader\"}],\"dbName\":\"lab_results\"},\"Appointment\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"doctorId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"doctor_id\"},{\"name\":\"patientId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"patient_id\"},{\"name\":\"facilityId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"facility_id\"},{\"name\":\"startTime\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"start_time\"},{\"name\":\"endTime\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"end_time\"},{\"name\":\"reason\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"status\",\"kind\":\"enum\",\"type\":\"AppointmentStatus\"},{\"name\":\"patient\",\"kind\":\"object\",\"type\":\"Patient\",\"relationName\":\"AppointmentToPatient\"},{\"name\":\"doctor\",\"kind\":\"object\",\"type\":\"Doctor\",\"relationName\":\"AppointmentToDoctor\"},{\"name\":\"facility\",\"kind\":\"object\",\"type\":\"Facility\",\"relationName\":\"AppointmentToFacility\"}],\"dbName\":\"appointments\"},\"EmergencyInfo\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"patientId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"patient_id\"},{\"name\":\"bloodType\",\"kind\":\"enum\",\"type\":\"BloodType\",\"dbName\":\"blood_type\"},{\"name\":\"chronicDiseases\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"chronic_diseases\"},{\"name\":\"emergencyContactName\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"emergency_contact_name\"},{\"name\":\"emergencyContactPhone\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"emergency_contact_phone\"},{\"name\":\"emergencyContactRelation\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"emergency_contact_relation\"},{\"name\":\"medicalDirectives\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"medical_directives\"},{\"name\":\"lastUpdatedAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"last_updated_at\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"created_at\"},{\"name\":\"patient\",\"kind\":\"object\",\"type\":\"Patient\",\"relationName\":\"EmergencyInfoToPatient\"}],\"dbName\":\"emergency_info\"},\"Assignment\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"doctorId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"doctor_id\"},{\"name\":\"patientId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"patient_id\"},{\"name\":\"assignedDate\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"assigned_date\"},{\"name\":\"facilityId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"facility_id\"},{\"name\":\"assignedById\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"assigned_by\"},{\"name\":\"assignedBy\",\"kind\":\"object\",\"type\":\"Admin\",\"relationName\":\"AdminToAssignment\"},{\"name\":\"status\",\"kind\":\"enum\",\"type\":\"AssignmentStatus\"},{\"name\":\"doctor\",\"kind\":\"object\",\"type\":\"Doctor\",\"relationName\":\"AssignmentToDoctor\"},{\"name\":\"patient\",\"kind\":\"object\",\"type\":\"Patient\",\"relationName\":\"AssignmentToPatient\"},{\"name\":\"facility\",\"kind\":\"object\",\"type\":\"Facility\",\"relationName\":\"AssignmentToFacility\"}],\"dbName\":\"assignments\"},\"Admin\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"userId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"user_id\"},{\"name\":\"facilityId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"facility_id\"},{\"name\":\"adminLevel\",\"kind\":\"enum\",\"type\":\"AdminLevel\",\"dbName\":\"admin_level\"},{\"name\":\"department\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"user\",\"kind\":\"object\",\"type\":\"User\",\"relationName\":\"AdminToUser\"},{\"name\":\"facility\",\"kind\":\"object\",\"type\":\"Facility\",\"relationName\":\"AdminToFacility\"},{\"name\":\"assignments\",\"kind\":\"object\",\"type\":\"Assignment\",\"relationName\":\"AdminToAssignment\"}],\"dbName\":\"admins\"},\"Allergy\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"allergey\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"severity\",\"kind\":\"enum\",\"type\":\"AllergySeverity\"},{\"name\":\"notes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"patientId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"patient_id\"},{\"name\":\"patient\",\"kind\":\"object\",\"type\":\"Patient\",\"relationName\":\"AllergyToPatient\"}],\"dbName\":\"allergies\"},\"ActivityLog\":{\"fields\":[{\"name\":\"id\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"userId\",\"kind\":\"scalar\",\"type\":\"Int\",\"dbName\":\"user_id\"},{\"name\":\"action\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"details\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"ipAddress\",\"kind\":\"scalar\",\"type\":\"String\",\"dbName\":\"ip_address\"},{\"name\":\"createdAt\",\"kind\":\"scalar\",\"type\":\"DateTime\",\"dbName\":\"created_at\"},{\"name\":\"user\",\"kind\":\"object\",\"type\":\"User\",\"relationName\":\"ActivityLogToUser\"}],\"dbName\":\"activity_logs\"}},\"enums\":{},\"types\":{}}")
defineDmmfProperty(exports.Prisma, config.runtimeDataModel)
config.engineWasm = {
  getRuntime: () => require('./query_engine_bg.js'),
  getQueryEngineWasmModule: async () => {
    const loader = (await import('#wasm-engine-loader')).default
    const engine = (await loader).default
    return engine 
  }
}

config.injectableEdgeEnv = () => ({
  parsed: {
    DATABASE_URL: typeof globalThis !== 'undefined' && globalThis['DATABASE_URL'] || typeof process !== 'undefined' && process.env && process.env.DATABASE_URL || undefined
  }
})

if (typeof globalThis !== 'undefined' && globalThis['DEBUG'] || typeof process !== 'undefined' && process.env && process.env.DEBUG || undefined) {
  Debug.enable(typeof globalThis !== 'undefined' && globalThis['DEBUG'] || typeof process !== 'undefined' && process.env && process.env.DEBUG || undefined)
}

const PrismaClient = getPrismaClient(config)
exports.PrismaClient = PrismaClient
Object.assign(exports, Prisma)

