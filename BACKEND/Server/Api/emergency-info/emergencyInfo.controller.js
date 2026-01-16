import * as emergencyService from "../../Services/emergencyInfo.js";
import prisma from "../../lib/prisma.js";


// emergencyInfo.controller.js

export async function updateMyEmergencyContactInfo(req, res) {
  try {

    if (req.user.role !== "PATIENT") {
      return res.status(403).json({
        success: false,
        message: "Only patients can manage their contact directives.",
      });
    }


    const allowedData = {
      emergencyContactName: req.body.emergencyContactName,
      emergencyContactPhone: req.body.emergencyContactPhone,
      emergencyContactRelation: req.body.emergencyContactRelation,
      medicalDirectives: req.body.medicalDirectives,
    };

    const updated = await emergencyService.updatePatientControlledInfo(
      req.user.id,
      allowedData
    );

    res.json({
      success: true,
      message: "Emergency contacts updated",
      data: updated
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}
export async function scanEmergencyQR(req, res) {
  const { token } = req.params;

  try {
    console.log(`[Emergency Scan] Attempting lookup for identifier: ${token}`);
    const data = await emergencyService.getEmergencyByToken(token);

    // Log the QR scan event for dashboard statistics
    try {
      await prisma.activityLog.create({
        data: {
          action: "QR_SCAN",
          details: `Emergency access for token/UPI: ${token}`,
          ipAddress: req.ip || req.headers['x-forwarded-for'] || "unknown"
        }
      });
    } catch (logError) {
      console.error("[Emergency Scan] Failed to log activity:", logError.message);
    }

    console.log(`[Emergency Scan] Success for ${token}`);
    res.json({ success: true, data });
  } catch (error) {
    console.error(`[Emergency Scan] Failed for ${token}: ${error.message}`);
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
}
