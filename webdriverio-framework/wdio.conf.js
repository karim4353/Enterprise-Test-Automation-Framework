
exports.config = {
    runner: 'local',
    specs: [
        './tests/features/**/*.feature',
        './tests/specs/**/*.js'
    ],
    maxInstances: 5,
    capabilities: [{
        maxInstances: 5,
        browserName: 'chrome'
    }],
    logLevel: 'info',
    framework: 'cucumber',
    cucumberOpts: {
        require: ['./tests/step-definitions/**/*.js'],
        timeout: 60000
    },
    services: ['selenium-standalone'],
    reporters: ['spec', ['junit', {outputDir: './reports/junit'}]],
    baseUrl: 'http://localhost'
}
