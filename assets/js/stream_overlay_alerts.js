---
---

function initObsIntegration() {    
    const overlayAlertWrapper = document.getElementById('overlay_alert_wrapper');
    const overlayAlertMsg = document.getElementById('overlay_alert_message');
    const overlayAlertSubmsg = document.getElementById('overlay_alert_submessage');

    const ALERT_ACTIONS = {
      alert_message: (data) => {
        console.log(data);
        overlayAlertMsg.innerHTML = data.message;
        overlayAlertSubmsg.innerHTML = data.submessage;
      },
      alert_msg_typing: (data) => {
        if (data.reveal) {
            overlayAlertMsg.style.width = "100%";
        }
        else {
            overlayAlertMsg.style.width = "0";
        }
      },
      alert_submsg_typing: (data) => {
        if (data.reveal) {
            overlayAlertSubmsg.style.width = "100%";
        }
        else {
            overlayAlertSubmsg.style.width = "0";
        }
      },
      alert_opacity: (data) => {
        if (data.visibility) {
            overlayAlertWrapper.style.opacity = "1";
        }
        else {
            overlayAlertWrapper.style.opacity = "0";
        }
      },
    };

    // Not in OBS: show instructions and testing buttons
    if (!window.obsstudio) {
        console.warn('obsstudio API not available (probably not running inside OBS)');
    }
    else {
        console.log(window.obsstudio.pluginVersion);
    }

    window.addEventListener('overlay-alert', function(event) {
        console.log('Alert:', event.detail.trigger);

        const action = ALERT_ACTIONS[event.detail.trigger];
        if (!action) {
            console.warn('Unknown transition:', event.detail.trigger);
            return;
        }

        action(event.detail);
    })
}

document.addEventListener('DOMContentLoaded', initObsIntegration);
