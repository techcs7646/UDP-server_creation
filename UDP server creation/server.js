import dgram from 'node:dgram';

const server = dgram.createSocket('udp4');

// Listen for messages
server.on("message", (msg, rinfo) => {
    console.log(`UDP Server received: ${msg} from ${rinfo.address}:${rinfo.port}`); 
    
});

// Listen for errors
server.on("error", (err) => {
    console.error("UDP Server error:", err);
});

// Start server
server.bind( 4000, () => {
    console.log("address:", server.address());
    console.log("UDP Server listening on port 4000");
});

