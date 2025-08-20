function generateUserAgent() {
    const device = document.getElementById("deviceSelect").value;
    const osVersion = document.getElementById("osVersionSelect").value;
    let userAgent = "";

    // Generating User-Agent based on selected device and OS version
    if (device === "iphone_14") {
        if (osVersion === "16_0") {
            userAgent = `Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBAV/512.0.0.58.128;FBBV/741947212;FBDV/iPhone14,2;FBMD/iPhone;FBSN/iOS;FBSV/16.0;FBSS/3;FBID/phone;FBLC/en_US;FBOP/5;FBRV/734157100;IABMV/1]`;
        }
    } else if (device === "iphone_13") {
        if (osVersion === "15_4") {
            userAgent = `Mozilla/5.0 (iPhone; CPU iPhone OS 15_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/19E241 [FBAN/FBIOS;FBAV/510.0.0.61.112;FBBV/739264567;FBDV/iPhone13,4;FBMD/iPhone;FBSN/iOS;FBSV/15.4;FBSS/3;FBID/phone;FBLC/en_US;FBOP/5;FBRV/730682800;IABMV/1]`;
        }
    } else if (device === "samsung_s22") {
        if (osVersion === "12") {
            userAgent = `Mozilla/5.0 (Linux; Android 12; SM-S908U Build/SP1A.210812.016) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/99.0.4844.74 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/507.0.0.55.109;]`;
        }
    } else if (device === "pixel_6") {
        if (osVersion === "12") {
            userAgent = `Mozilla/5.0 (Linux; Android 12; Pixel 6 Pro Build/SP1A.210812.016) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/99.0.4844.72 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/507.0.0.55.109;]`;
        }
    } else if (device === "oneplus_9") {
        if (osVersion === "11") {
            userAgent = `Mozilla/5.0 (Linux; Android 11; OnePlus 9 Pro Build/RKQ1.200710.002) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/507.0.0.55.109;]`;
        }
    }

    document.getElementById("userAgent").textContent = userAgent;
    checkUserAgentValidity(userAgent);
}

function copyToClipboard() {
    const userAgent = document.getElementById("userAgent").textContent;
    navigator.clipboard.writeText(userAgent).then(function() {
        document.getElementById("status").textContent = "User-Agent copied to clipboard!";
        document.getElementById("status").style.color = "green";
    }).catch(function() {
        document.getElementById("status").textContent = "Failed to copy User-Agent!";
        document.getElementById("status").style.color = "red";
