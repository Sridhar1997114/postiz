console.log('Test: Starting @mastra/mcp import...');
const startTime = Date.now();

import('@mastra/mcp')
  .then((mcp) => {
    console.log('Success! Imported @mastra/mcp in', Date.now() - startTime, 'ms');
    console.log('Available exports:', Object.keys(mcp));
    process.exit(0);
  })
  .catch((err) => {
    console.error('Error importing @mastra/mcp:', err);
    process.exit(1);
  });
