
        'use strict';


        // ==========================================
        // DOM ELEMENTS
        // ==========================================

        const playersSlider = document.getElementById('players-slider');

        const playersVal = document.getElementById('players-val');

        const playersMeme = document.getElementById('players-meme');

        const tntSlider = document.getElementById('tnt-slider');

        const tntVal = document.getElementById('tnt-val');

        const tntMeme = document.getElementById('tnt-meme');

        const modBtns = document.querySelectorAll('.mod-btn');

        const resultCard = document.getElementById('result-card');

        const shareBtn = document.getElementById('share-btn');

        const copyStatus = document.getElementById('copy-status');

        const tpsBadge = document.getElementById('tps-badge');

        const customWarning = document.getElementById('custom-warning');

        const planPrice = document.getElementById('plan-price');

        const pricePeriod = document.getElementById('price-period');


        // ==========================================
        // STATE
        // ==========================================

        let modRam = 0;

        let selectedModpack = 'Pure Vanilla / Paper';

        let animationTimer = null;

        let copyTimer = null;


        // ==========================================
        // PLAYER MEMES
        // ==========================================

        const playerMemes = [

            {
                max: 2,
                text: '"Just you and your duo. Cozy, peaceful, zero drama."'
            },

            {
                max: 6,
                text: '"The classic Discord group chat. Half will quit after finding diamonds."'
            },

            {
                max: 15,
                text: '"Full SMP mode. Someone is definitely stealing diamonds from spawn."'
            },

            {
                max: 30,
                text: '"Mini-community server. Factions and server wars guaranteed."'
            },

            {
                max: 50,
                text: '"Content creator chaos. Prepare for 50 people screaming in voice chat."'
            }

        ];


        // ==========================================
        // TNT LEVELS
        // ==========================================

        const tntLevels = {

            1: {
                label: 'Level 1: Peaceful Farming',
                meme: '"Planting wheat and breeding pink sheep. Zero stress."',
                extraRam: 0
            },

            2: {
                label: 'Level 2: Redstone Farms',
                meme: '"Someone built an automatic chicken cooker that drops FPS to 12."',
                extraRam: 1
            },

            3: {
                label: 'Level 3: Shulkercraft Perimeter',
                meme: '"Building a massive TNT duper world-eater. Respect."',
                extraRam: 2
            },

            4: {
                label: 'Level 4: 5,000 TNT TikTok',
                meme: '"We are blowing up an entire mountain just for a 10-second clip."',
                extraRam: 4
            },

            5: {
                label: 'Level 5: Server Meltdown',
                meme: '"100,000 TNT blocks. Trying to turn the server PC into a toaster."',
                extraRam: 6
            }

        };


        // ==========================================
        // HOSTING PLANS
        // ==========================================

        const plans = [

            {
                ram: 4,
                name: 'Creeper Plan (4GB)',
                price: '€11.04',
                icon: '💣',
                tag: 'BEST FOR STARTERS',
                verdict: '"Your dirt house is safe. Even if Dave blows up a creeper near the storage room."'
            },

            {
                ram: 6,
                name: 'Pigman Plan (6GB)',
                price: '€16.56',
                icon: '🐷',
                tag: 'POPULAR FOR FRIENDS',
                verdict: '"Handles lighter modpacks, Nether portals and late-night grinding."'
            },

            {
                ram: 8,
                name: 'Blaze Plan (8GB)',
                price: '€22.08',
                icon: '🔥',
                tag: 'MODPACK BEAST',
                verdict: '"Built for heavier modpacks, big redstone contraptions and chaotic friend groups."'
            },

            {
                ram: 12,
                name: 'Warden Plan (12GB)',
                price: '€33.12',
                icon: '👾',
                tag: 'HEAVY DUTY',
                verdict: '"More room for demanding modpacks, large builds and busy multiplayer worlds."'
            },

            {
                ram: 16,
                name: 'Ender Dragon (16GB)',
                price: '€44.16',
                icon: '🐉',
                tag: 'HIGH PERFORMANCE',
                verdict: '"Our largest listed configuration. Built for demanding Minecraft adventures."'
            }

        ];


        // ==========================================
        // ANIMATION
        // ==========================================

        function triggerShake() {

            if (animationTimer) {
                clearTimeout(animationTimer);
            }

            resultCard.classList.remove('shake-hard');

            // Restart animation
            void resultCard.offsetWidth;

            resultCard.classList.add('shake-hard');

            animationTimer = setTimeout(() => {

                resultCard.classList.remove('shake-hard');

                animationTimer = null;

            }, 550);

        }


        // ==========================================
        // CALCULATE SERVER REQUIREMENTS
        // ==========================================

        function calculate() {

            const players = Number(playersSlider.value);

            const tnt = Number(tntSlider.value);

            const tntData = tntLevels[tnt];


            // Update player information

            playersVal.textContent = players;

            const playerMeme = playerMemes.find(
                item => players <= item.max
            );

            playersMeme.textContent = playerMeme.text;


            // Update TNT information

            tntVal.textContent = tntData.label;

            tntMeme.textContent = tntData.meme;


            // Estimate RAM requirements.
            // This is a simplified heuristic, not a benchmark.

            const neededRam = Math.max(
                4,
                2 +
                Math.ceil(players / 5) +
                modRam +
                tntData.extraRam
            );


            // Select the smallest available plan
            // that meets the estimated RAM requirement.

            const selectedPlan = plans.find(
                plan => plan.ram >= neededRam
            ) || plans[plans.length - 1];


            const exceedsPlans = neededRam > 16;


            // Update plan details

            document.getElementById('mob-icon').textContent =
                exceedsPlans ? '🛠️' : selectedPlan.icon;

            document.getElementById('plan-tag').textContent =
                exceedsPlans ? 'CUSTOM CONFIGURATION RECOMMENDED' : selectedPlan.tag;

            document.getElementById('plan-name').textContent =
                exceedsPlans ? 'Custom Server Plan' : selectedPlan.name;

            document.getElementById('plan-specs').textContent =
                exceedsPlans
                    ? `At least ${neededRam}GB estimated RAM • Ryzen 9 7950X`
                    : `${selectedPlan.ram}GB RAM • Ryzen 9 7950X`;

            document.getElementById('verdict-text').textContent =
                exceedsPlans
                    ? '"Your world is getting seriously demanding. Contact the team for a custom configuration."'
                    : selectedPlan.verdict;


            // Update price

            // Never present the largest listed plan's price as the price
            // for a custom configuration that requires more RAM.
            planPrice.textContent = exceedsPlans
                ? 'Custom quote'
                : selectedPlan.price;

            pricePeriod.classList.toggle('hidden', exceedsPlans);


            // Custom configuration warning

            customWarning.classList.toggle(
                'hidden',
                !exceedsPlans
            );


            // Update status badge

            if (exceedsPlans) {

                tpsBadge.textContent = 'Custom Setup';

                tpsBadge.className =
                    'px-2.5 py-1 rounded text-xs font-bold bg-amber-500/20 text-amber-400 border border-amber-500/30 whitespace-nowrap';

            } else {

                tpsBadge.textContent = 'Estimated Fit';

                tpsBadge.className =
                    'px-2.5 py-1 rounded text-xs font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 whitespace-nowrap';

            }


            // Trigger visual feedback at maximum chaos

            if (tnt === 5) {
                triggerShake();
            }

        }


        // ==========================================
        // MODPACK BUTTONS
        // ==========================================

        modBtns.forEach(btn => {

            btn.addEventListener('click', () => {

                modBtns.forEach(button => {

                    button.classList.remove('active');

                    button.classList.remove(
                        'border-[#00B8FF]',
                        'bg-[#00B8FF]/10'
                    );

                    button.classList.add(
                        'border-slate-800',
                        'bg-slate-900/60'
                    );

                    button.setAttribute('aria-pressed', 'false');

                });


                // Activate selected modpack

                btn.classList.add('active');

                btn.classList.remove(
                    'border-slate-800',
                    'bg-slate-900/60'
                );

                btn.classList.add(
                    'border-[#00B8FF]',
                    'bg-[#00B8FF]/10'
                );

                btn.setAttribute('aria-pressed', 'true');


                // Update RAM modifier

                modRam = Number(btn.dataset.ram);

                selectedModpack = btn.querySelector(
                    '.font-bold'
                ).textContent.trim();


                calculate();

            });

        });


        // ==========================================
        // SLIDER EVENTS
        // ==========================================

        playersSlider.addEventListener('input', calculate);

        tntSlider.addEventListener('input', calculate);


        // ==========================================
        // CLIPBOARD FALLBACK
        // ==========================================

        async function copyToClipboard(text) {

            if (
                navigator.clipboard &&
                window.isSecureContext
            ) {

                await navigator.clipboard.writeText(text);

                return;

            }


            // Fallback for older browsers and non-secure contexts

            const textarea = document.createElement('textarea');

            textarea.value = text;

            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';

            document.body.appendChild(textarea);

            textarea.select();

            const successful = document.execCommand('copy');

            textarea.remove();

            if (!successful) {
                throw new Error('Clipboard copy failed');
            }

        }


        // ==========================================
        // SHARE RESULT
        // ==========================================

        shareBtn.addEventListener('click', async () => {

            const players = playersSlider.value;

            const tnt = tntSlider.value;

            const plan = document.getElementById(
                'plan-name'
            ).textContent;

            const ram = document.getElementById(
                'plan-specs'
            ).textContent;

            const message =

                `🎮 Our Minecraft squad needs a server!\n\n` +

                `👥 Players: ${players}\n` +

                `🧩 Modpack: ${selectedModpack}\n` +

                `💥 TNT Level: ${tnt}/5\n` +

                `🚀 Recommended: ${plan}\n` +

                `💾 ${ram}\n\n` +

                `Check your server requirements with WiseHosting!`;

            const originalText = 'Copy Result to Share on Discord';


            shareBtn.disabled = true;

            shareBtn.textContent = 'Copying...';

            copyStatus.textContent = '';


            try {

                await copyToClipboard(message);

                shareBtn.textContent = '✓ Copied!';

                copyStatus.textContent =
                    'Your result is ready to paste into Discord!';

            } catch (error) {

                console.error('Clipboard error:', error);

                shareBtn.textContent = 'Copy Failed';

                copyStatus.textContent =
                    'Unable to copy. Please try using HTTPS or a supported browser.';

            }


            if (copyTimer) {
                clearTimeout(copyTimer);
            }

            copyTimer = setTimeout(() => {

                shareBtn.textContent = originalText;

                shareBtn.disabled = false;

                copyTimer = null;

            }, 2500);

        });


        // ==========================================
        // FOOTER YEAR
        // ==========================================

        document.getElementById('current-year').textContent =
            new Date().getFullYear();


        // ==========================================
        // INITIALIZE CALCULATOR
        // ==========================================

        calculate();

