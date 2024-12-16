module.exports = {
    react : {
        debug : true,

        lifecycle : {
            /**
             * Decide if you want to see Update Cycles as well
             */
            includeUpdate: false,

            /**
             * Filter for Instrumenting Lifecycle of Components / True = Will be instrumented
             */
            instrument: (filename) => {
                return false;
            }
        },

        input : {
            /**
             * Allows you to filter the instrumentation for touch events, refresh events and picker events in certain files
             * True = Will be instrumented
             */
            instrument: (filename) => {
                return true;
            }
        }
    },
    android : {
        // Those configs are copied 1:1
        config : `
        dynatrace {
            configurations {
                defaultConfig {
                    autoStart {
                        applicationId 'f47607ac-7b27-4d83-b7f7-2386b876f07b'
                         beaconUrl 'https://nmc622.dynatrace-managed.com:9999/mbeacon/4612ca72-99ee-4b9f-ab6b-89389191760c'
                    }
                    userOptIn true
                    agentBehavior.startupLoadBalancing true
                    debug.agentLogging true
                }
            }
        }
        `
    },
    ios : {
        // Those configs are copied 1:1
        config : `
        <key>DTXApplicationID</key>
        <string>f47607ac-7b27-4d83-b7f7-2386b876f07b</string>
        <key>DTXBeaconURL</key>
        <string>https://godrejcag.godrejagrovet.com:9999/mbeacon/4612ca72-99ee-4b9f-ab6b-89389191760c</string>
        <key>DTXLogLevel</key>
        <string>ALL</string>
        <key>DTXUserOptIn</key>
        <false/>
        <key>DTXStartupLoadBalancing</key>
        <true/>
        `
    }
}
