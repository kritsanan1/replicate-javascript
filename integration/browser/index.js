import Replicate from "replicate";

/**
 * @param {string} - token the REPLICATE_API_TOKEN
 */
window.main = async (token) => {
  const replicate = new Replicate({ auth: token });
  
  // Optimize for mobile by using shorter timeout and smaller batch sizes
  const stream = replicate.stream(
    "replicate/canary:30e22229542eb3f79d4f945dacb58d32001b02cc313ae6f54eef27904edf3272",
    {
      input: {
        text: "Betty Browser",
      },
    }
  );

  const output = [];
  let eventCount = 0;
  
  for await (const event of stream) {
    output.push(String(event));
    eventCount++;
    
    // For mobile optimization, limit processing on slower devices
    if (eventCount % 10 === 0) {
      // Allow UI to update on mobile devices
      await new Promise(resolve => setTimeout(resolve, 0));
    }
  }
  
  return output.join("");
};

/**
 * Mobile-optimized version with progress callback
 * @param {string} token - the REPLICATE_API_TOKEN
 * @param {function} onProgress - callback for progress updates
 */
window.mainWithProgress = async (token, onProgress) => {
  const replicate = new Replicate({ auth: token });
  
  const output = [];
  let totalEvents = 0;
  
  const stream = replicate.stream(
    "replicate/canary:30e22229542eb3f79d4f945dacb58d32001b02cc313ae6f54eef27904edf3272",
    {
      input: {
        text: "Betty Browser Mobile",
      },
    }
  );

  for await (const event of stream) {
    output.push(String(event));
    totalEvents++;
    
    // Report progress for mobile UI
    if (onProgress && totalEvents % 5 === 0) {
      onProgress({
        events: totalEvents,
        currentOutput: output.join(""),
        timestamp: Date.now()
      });
    }
    
    // Yield control to prevent blocking on mobile
    if (totalEvents % 20 === 0) {
      await new Promise(resolve => setTimeout(resolve, 1));
    }
  }
  
  return output.join("");
};
