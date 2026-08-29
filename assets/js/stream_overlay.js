---
---

function formatName(input) {
  if (typeof input !== "string") return "";

  if (!input.startsWith("BR_")) return "";

  return input
    .slice(3)
    .toLowerCase()
    .replace(/(^|_)([a-z])/g, (match, prefix, char) => prefix + char.toUpperCase());
}

function capitalize(val) {
    return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

function initObsIntegration() {    

    const warning = document.getElementById('warning');
    const overlayTextWrapper = document.getElementById('overlay_text_wrapper');
    const overlayText = document.getElementById('overlay_text');
    const overlayCam = document.getElementById('overlay_cam');
    const particles = document.getElementById('particles-js');

    const TRANSITION_ACTIONS = {
      Show_Background: () => {
        particles.classList.add('show_background');
      },
      Hide_Background: () => {
        particles.classList.remove('show_background');
      },

      Show_Particles: () => {
        particles.style.opacity = "1";
      },
      Hide_Particles: () => {
        particles.style.opacity = "0";
      },

      Show_Camera: () => {
        overlayTextWrapper.classList.add('text_position_top');
        overlayCam.classList.add('show_cam');
      },
      Hide_Camera: () => {
        overlayTextWrapper.classList.remove('text_position_top');
        overlayCam.classList.remove('show_cam');
      },

      Type_Text: () => {
        overlayText.style.width = "100%";
      },
      Untype_Text: () => {
        overlayText.style.width = "0";
      },

      Show_Text: () => {
        overlayTextWrapper.style.opacity = "1";
      },
      Hide_Text: () => {
        overlayTextWrapper.style.opacity = "0";
      },
    };

    const STATUSES = {{ site.statuses | jsonify }};
    for (const status of STATUSES) {
      if (status.name) {
        TRANSITION_ACTIONS[status.name] = () => {
          overlayText.textContent = status.text;
        };
      }
    }

    // Not in OBS: show instructions and testing buttons
    if (!window.obsstudio) {
        console.warn('obsstudio API not available (probably not running inside OBS)');
        warning.style.display = 'block';
        document.body.style.backgroundColor = "#000";

        const p_TRANSITION_ACTIONS = document.getElementById("TRANSITION_ACTIONS")
        const devPanel = document.createElement('div');
        devPanel.style.position = 'fixed';
        devPanel.style.top = '10px';
        devPanel.style.left = '10px';
        devPanel.style.zIndex = '9999';
        devPanel.style.background = 'rgba(0,0,0,0.7)';
        devPanel.style.color = '#fff';
        devPanel.style.padding = '8px';
        devPanel.style.fontSize = '12px';
        for (const key of Object.keys(TRANSITION_ACTIONS)) {
          devPanel.innerHTML += "<button data-t='" + key + "'>" + key + "</button>"
          p_TRANSITION_ACTIONS.innerHTML += "<br/>" + "BR_" + key
        }
        document.body.appendChild(devPanel);

        devPanel.addEventListener('click', (e) => {
            const t = e.target.dataset.t;
            if (t && TRANSITION_ACTIONS[t]) {
            TRANSITION_ACTIONS[t]();
            }
        });

        TRANSITION_ACTIONS["Show_Particles"]()
        TRANSITION_ACTIONS["Show_Text"]()
        TRANSITION_ACTIONS["Type_Text"]()

      return;
    }
    else {
        console.log(window.obsstudio.pluginVersion);
    }

    // WIP
    window.addEventListener('overlay-alert', function(event) {
        console.log(event.detail);
        switch (event.detail.triggerName) {
            case "Subscription":
                let tier = event.detail.tier
                if (tier === "prime") {
                    tier = "with " + capitalize(tier);
                } else {
                    tier = "at " + capitalize(tier);
                }
                console.log(`${event.detail.user} subscribed ${tier}!`);

            case "Raid":
                console.log(`${event.detail.user} raided with ${event.detail.viewers} viewers!`);

            case "Donation":
                let d_message = "";
                if (event.detail.isPublic && event.detail.message[0] != "%" ) { 
                    d_message = event.detail.message; 
                }
                console.log(`${event.detail.from} just donated ${event.detail.amount} ${event.detail.currency}!`);
                console.log(d_message);

            case "Cheer":
                let c_message = "";
                if (event.detail.message[0] != "%" ) { 
                    c_message = event.detail.message; 
                }
                console.log(`${event.detail.user} just cheered with ${event.detail.bits} bits!`);
                console.log(c_message);
        }
    })
    // ---

    window.addEventListener('overlay-transition', function(event) {
        console.log('Transition:', event.detail.triggerName);

        if (!event.detail.triggerName.startsWith("BR_")) return;

        const action = TRANSITION_ACTIONS[event.detail.triggerName.slice(3)];
        if (!action) {
            console.warn('Unknown transition:', event.detail.triggerName);
            return;
        }

        action();
    })
}

document.addEventListener('DOMContentLoaded', initObsIntegration);
