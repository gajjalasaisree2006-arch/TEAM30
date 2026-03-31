#!/usr/bin/env node
const path = require('path');
process.env.DANGEROUSLY_DISABLE_HOST_CHECK = 'true';
process.env.PORT = 3000;
process.env.HOST = '0.0.0.0';

// Require react-scripts/scripts/start
require('react-scripts/scripts/start.js');
