let failedAttempts = 0;
function verifyCertificate() {

    let certificateID = document.getElementById("certificateID").value.trim().toUpperCase();

    let result = document.getElementById("result");

    // Check if input is empty
    if (certificateID === "") {
        result.className = "error";
        result.textContent = "Please enter a certificate number.";
        return;
    }

    // Sample registered certificates
    let certificates = ["CERT001", "CERT002", "KP2026-001"];

    // Check certificate
    

    if (certificates.includes(certificateID)) {

    failedAttempts = 0;

    result.className = "success";
    result.textContent = "SUCCESS! Certificate is registered. Failed attempts reset to 0.";

}
        
    else {

    failedAttempts++;

    result.className = "error";

    result.textContent = "INVALID! Certificate not found. Failed attempts: " + failedAttempts;

    if (failedAttempts >= 3) {
        result.textContent += " WARNING! Suspicious activity detected.";
    }

}
        
        

}
    

