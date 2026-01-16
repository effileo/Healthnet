// Utility to detect local network IP address
// This runs in the browser and uses WebRTC to detect the local network IP

export async function getLocalNetworkIP(): Promise<string | null> {
    return new Promise((resolve) => {
        // Create a dummy peer connection
        const pc = new RTCPeerConnection({ iceServers: [] });

        // Create a dummy data channel
        pc.createDataChannel('');

        // Create an offer
        pc.createOffer().then(offer => pc.setLocalDescription(offer));

        // Listen for ICE candidates
        pc.onicecandidate = (ice) => {
            if (!ice || !ice.candidate || !ice.candidate.candidate) {
                resolve(null);
                return;
            }

            const candidateStr = ice.candidate.candidate;

            // Extract IP address from candidate string
            // Format: "candidate:... typ host" contains local IP
            const ipRegex = /([0-9]{1,3}\.){3}[0-9]{1,3}/;
            const match = candidateStr.match(ipRegex);

            if (match && match[0]) {
                const ip = match[0];
                // Filter out loopback addresses
                if (!ip.startsWith('127.') && !ip.startsWith('0.')) {
                    pc.close();
                    resolve(ip);
                }
            }
        };

        // Timeout after 2 seconds
        setTimeout(() => {
            pc.close();
            resolve(null);
        }, 2000);
    });
}
