---
---

  function initObsIntegration() {
    const warning = document.getElementById('warning');
    const overlayTextWrapper = document.getElementById('overlay_text_wrapper');
    const overlayText = document.getElementById('overlay_text');
    const overlayCam = document.getElementById('overlay_cam');
    const particles = document.getElementById('particles-js');

      const TRANSITION_ACTIONS = {
        Background: (data) => {
            if (!data) {
              if (particles.classList.contains("show_background")) {
                particles.classList.remove('show_background');
              } else {
                particles.classList.add('show_background');
              }
            }
            if (data.show) {
              particles.classList.add('show_background');
            } else {
              particles.classList.remove('show_background');
            }
          },
          Particles: (data) => {
              if (!data) {
                if (!particles.style.opacity || particles.style.opacity === "0") {
                  particles.style.opacity = "1"
                } else {
                  particles.style.opacity = "0"
                }
              }
            particles.style.opacity = (data.show ? "1" : "0");
          },
          Camera: (data) => {
              if (!data) {
                if (overlayTextWrapper.classList.contains("text_position_top")) {
                  overlayTextWrapper.classList.remove('text_position_top');
                  overlayCam.classList.remove('show_cam');
                } else {
                  overlayTextWrapper.classList.add('text_position_top');
                  overlayCam.classList.add('show_cam');
                }
              }
            if (data.show) {
              overlayTextWrapper.classList.add('text_position_top');
              overlayCam.classList.add('show_cam');
            } else {
              overlayTextWrapper.classList.remove('text_position_top');
              overlayCam.classList.remove('show_cam');
            }
          },
          Typing: (data) => {
              if (!data) {
                if (!overlayText.style.width || overlayText.style.width === "0px") {
                  overlayText.style.width = "100%";
                } else {
                  overlayText.style.width = "0";
                }
              }
            overlayText.style.width = (data.show ? "100%" : "0");
          },
          Text: (data) => {
              if (!data) {
                if (!overlayTextWrapper.style.opacity || overlayTextWrapper.style.opacity === "0") {
                  overlayTextWrapper.style.opacity = "1";
                } else {
                  overlayTextWrapper.style.opacity = "0";
                }
              }
            overlayTextWrapper.style.opacity = (data.show ? "1" : "0");
          },
          Text_Content: (data) => {
            overlayText.textContent = data.text;
          }
        };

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
              if (key === "Text_Content") continue;
              devPanel.innerHTML += "<button data-t='" + key + "'>" + key + "</button>"
              //p_TRANSITION_ACTIONS.innerHTML += "<br/>" + "BR_" + key
            }
          devPanel.innerHTML += "Text_Content: <input id='Text_Content' type='text' data-t='Text_Content' />"
          document.body.appendChild(devPanel);

          const TEXTCONTENT = document.getElementById("Text_Content")

          devPanel.addEventListener('click', (e) => {
            const t = e.target.dataset.t;
              if (t === "Text_Content") return;
              if (t && TRANSITION_ACTIONS[t]) {
                TRANSITION_ACTIONS[t]();
              }
            });

          devPanel.addEventListener('keypress', (e) => {
            if (e.key === "Enter") {
              if (TEXTCONTENT.value) {
                TRANSITION_ACTIONS.Text_Content({ text: TEXTCONTENT.value })
              }
            }
          });

          TRANSITION_ACTIONS["Particles"]({ show: true })
          TRANSITION_ACTIONS["Text"]({ show: true })
          TRANSITION_ACTIONS["Typing"]({ show: true })

          return;

        }
        else {
          console.log(window.obsstudio.pluginVersion);
        }

      window.addEventListener('overlay-transition', function (event) {
        let trigger = event.detail.trigger
        console.log('Transition:', trigger);

          const action = TRANSITION_ACTIONS[trigger];
          if (!action) {
            console.warn('Unknown transition:', trigger);
            return;
          }

          action(event.detail);
        })
    }

document.addEventListener('DOMContentLoaded', initObsIntegration);
