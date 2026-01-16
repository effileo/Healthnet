import * as labService from "../../../Services/labResult.js";



// labtech docator are allowed tro  create labresult

export async function uploadLabResultController(req, res) {
  console.log(`[uploadLabResultController] Request Body:`, req.body);
  try {
    const { patientId, resultType } = req.body;

    // Ensure a file was uploaded
    if (!req.file) {
      console.warn(`[uploadLabResultController] No file provided in request`);
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });
    }

    console.log(`[uploadLabResultController] File received: ${req.file.originalname}, Size: ${req.file.size}, Path: ${req.file.path}`);

    // Construct relative URL for the database
    // req.file.filename gives us the unique name we generated in config/local-storage.js
    const relativePath = `uploads/${req.file.filename}`;

    // Create lab result
    const labResult = await labService.createLabResult({
      patientId,
      userId: req.user.id,
      filePath: relativePath,
      resultType,
    });

    console.log(`[uploadLabResultController] Lab result created successfully: ID ${labResult.id}`);
    res.status(201).json({ success: true, data: labResult });
  } catch (error) {
    console.error(`[uploadLabResultController] Error:`, error);
    res.status(400).json({ success: false, message: error.message });
  }
}


export async function getPatientLabResultsController(req, res) {
  try {
    const results = await labService.getPatientLabResults({
      patientId: req.params.patientId,
      user: req.user
    });
    res.json({ success: true, data: results });
  } catch (error) {
    res.status(403).json({ success: false, message: error.message });
  }
}

export async function getPatientLabResultsByIdController(req, res) {
  try {
    const results = await labService.getLabResultById({
      id: req.params.id,
      user: req.user
    });
    res.json({ success: true, data: results });
  } catch (error) {
    res.status(403).json({ success: false, message: error.message });
  }


}

export async function getPendingLabResultsController(req, res) {
  try {
    const results = await labService.getPendingLabResults({
      user: req.user
    });
    res.json({ success: true, data: results });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}

export async function getMyUploadsController(req, res) {
  try {
    const results = await labService.getMyUploads({
      userId: req.user.id
    });
    res.json({ success: true, data: results });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
}
