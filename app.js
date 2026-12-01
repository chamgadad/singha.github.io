(function () {
  /* ========================================================================
     1. Career Milestones Data (Derived directly from Karan_Singha_2026.pdf)
     ======================================================================== */
  var STAGES = [
    {
      index: 0,
      code: 'STAGE 01',
      year: '2014',
      rank: 'Operations Base',
      shortName: 'Ops Base',
      org: 'Early Operations & Delhi University',
      role: 'Subject Matter Expert, Dispatcher & Customer Care',
      tenure: 'Jul 2014 to Feb 2018',
      x: 240,
      summary:
        'Started across Policybazaar, LA Dispatch (Los Angeles limousine operations), and Limeroad while earning a Bachelors in English Literature at University of Delhi.',
      learning:
        'Operations rigor, calm execution under live queues, and understanding real customer friction before writing brand copy.',
      deliverables: [
        'Policybazaar · Subject Matter Expert (Jul 2014 to Mar 2016)',
        'LA Dispatch · Limousine Booking Dispatcher (Aug 2016 to Dec 2016)',
        'Limeroad.com · Customer Care Executive (Jun 2017 to Feb 2018)',
        'University of Delhi · Bachelors in English Literature (2013 to 2017)'
      ],
      actions: []
    },
    {
      index: 1,
      code: 'STAGE 02',
      year: '2018',
      rank: 'D2C Growth Lead',
      shortName: 'The Man Co.',
      org: 'The Man Company',
      role: 'Social Media Manager',
      tenure: 'Feb 2018 to Jun 2022',
      x: 680,
      summary:
        'Led end to end product launch campaigns alongside always on social media. Grew 100k followers in a year and launched The Man Club membership program.',
      learning:
        'Pairing structured launch calendars with sharp brand voice turns daily social channels into measurable D2C acquisition engines.',
      deliverables: [
        'Grew 100k followers within 12 months',
        'Launched The Man Club membership program',
        'End to end product launches and BAU social media planning',
        'Brand communication and D2C campaign execution'
      ],
      actions: []
    },
    {
      index: 2,
      code: 'STAGE 03',
      year: '2022',
      rank: 'Studio Builder',
      shortName: 'LAIQA',
      org: 'LAIQA (Women Wellness Brand)',
      role: 'Social Media Manager',
      tenure: 'Jun 2022 to Nov 2022',
      x: 1120,
      summary:
        'Built an in house content creation studio from scratch, launched a premium range of menstrual care products, and shipped culturally bold social campaigns.',
      learning:
        'In house production agility lets a challenger brand speak on real cultural moments like mental health and respect with zero agency lag.',
      deliverables: [
        'Not Only 9 Days Navratri social campaign',
        'Make the brand more responsible anxiety sequence',
        'Strong women brief cultural post (2022)',
        'In house content setup, digital marathon and product launch'
      ],
      actions: [
        { label: 'View Not Only 9 Days', href: '#case-not-only-9', primary: true },
        { label: 'View Anxiety Concept', href: '#case-responsible', primary: false }
      ]
    },
    {
      index: 3,
      code: 'STAGE 04',
      year: '2023',
      rank: 'Vertical & Film Lead',
      shortName: 'Marcom Ave',
      org: 'The Marcom Avenue',
      role: 'Lead, Social Media',
      tenure: 'Nov 2022 to Dec 2023',
      x: 1560,
      summary:
        'Led the SMO vertical, launched and ran Woah Films (in house production house), and pitched brand strategy directly to CXOs across industries.',
      learning:
        'Translating creative concepts into boardroom commercial value while leading video, podcast, and multi brand teams.',
      deliverables: [
        'Launched and led Woah Films production house',
        'Reliance MET City, Titan Corporate Gifting, Varun Beverages, Elle Decor Home',
        'CXO pitches across real estate, FMCG, and interiors',
        'Team leadership across video production, podcasts, and social strategy'
      ],
      actions: [
        { label: 'Inspect Titan & Elle Decor Grids', href: '#social-systems', primary: true, tab: 'elle' }
      ]
    },
    {
      index: 4,
      code: 'STAGE 05',
      year: '2024',
      rank: 'Group Head',
      shortName: 'Innocean',
      org: 'Innocean (Hyundai Motor Group)',
      role: 'Group Head, Content & Social Media',
      tenure: 'Apr 2024 to Apr 2026',
      x: 2000,
      summary:
        'Led the digital marketing team responsible for Hyundai Motors alongside non auto creative solutions for lifestyle and consumer brands.',
      learning:
        'Orchestrating 100 creator ecosystems and pioneering AI native film production without sacrificing human narrative truth.',
      deliverables: [
        'Test Driven by 100 · CRETA Electric (100 creators, 200+ destinations, 15,000+ km)',
        'AI Trip Planner · First automotive launch film in India made with AI',
        'The Origins of Kerala campaign for Hyundai',
        'Non auto creative mandates: Swiss Beauty and TRIGGR audio'
      ],
      actions: [
        { label: 'View Test Driven by 100', href: '#case-test-driven', primary: true },
        { label: 'View AI Trip Planner', href: '#case-ai-trip', primary: false }
      ]
    },
    {
      index: 5,
      code: 'STAGE 06',
      year: '2026',
      rank: 'Associate Account Director',
      shortName: 'Cheil Samsung',
      org: 'Cheil (Samsung Group)',
      role: 'Associate Account Director',
      tenure: 'Apr 2026 to Today',
      x: 2440,
      summary:
        'Leading Digital and Influencer strategy for Samsung Mobile India, steering flagship launches with a 200cr+ budget.',
      learning:
        'Aligning massive flagship product launches and creator architecture at national enterprise scale while keeping ideas fresh.',
      deliverables: [
        'Digital and Influencer strategy for Samsung Mobile India (200cr+ budget)',
        'Samsung Influencers ecosystem architecture',
        'Galaxy Z Fold8 Launch campaign strategy',
        'Cross platform advertising and creator governance'
      ],
      actions: [
        { label: 'Start a conversation', href: '#contact', primary: true }
      ]
    }
  ];

  var TOOL_BLOCKS = [
    { x: 400, y: 210, label: 'Excel', hit: false, bump: 0 },
    { x: 560, y: 195, label: 'Photoshop', hit: false, bump: 0 },
    { x: 900, y: 200, label: 'Premiere Pro', hit: false, bump: 0 },
    { x: 1300, y: 195, label: 'Claude', hit: false, bump: 0 },
    { x: 1460, y: 210, label: 'Midjourney', hit: false, bump: 0 },
    { x: 1780, y: 195, label: 'Runway', hit: false, bump: 0 },
    { x: 2180, y: 200, label: 'Nano Banana', hit: false, bump: 0 },
    { x: 2320, y: 210, label: 'Lovable', hit: false, bump: 0 }
  ];

  var WORLD_WIDTH = 2720;
  var GROUND_Y = 344;

  /* ========================================================================
     2. Optional Retro Web Audio Synth (User Controlled, Off by Default)
     ======================================================================== */
  var soundEnabled = false;
  var audioCtx = null;

  function playTone(freq, duration, type, slideTo) {
    if (!soundEnabled) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = type || 'square';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(slideTo, audioCtx.currentTime + duration);
      }
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      /* Audio blocked or unsupported */
    }
  }

  /* ========================================================================
     3. Arcade State & Physics
     ======================================================================== */
  var canvas = document.getElementById('arcade-canvas');
  var ctx = canvas ? canvas.getContext('2d') : null;

  var player = {
    x: 110,
    y: GROUND_Y,
    vx: 0,
    vy: 0,
    facing: 1,
    grounded: true,
    walkPhase: 0,
    sparkTimer: 0
  };

  var cameraX = 0;
  var keys = { left: false, right: false };
  var activeStageIndex = 0;
  var unlockedStages = [true, false, false, false, false, false];
  var collectedTools = [];
  var coins = [];
  var sparks = [];
  var popups = [];
  var autoWalkTargetX = null;
  var autoTourActive = false;
  var autoTourPause = 0;
  var announcerTimeout = null;

  function initCollectibles() {
    coins = [];
    for (var i = 0; i < 12; i++) {
      coins.push({
        x: 330 + i * 195,
        y: GROUND_Y - (i % 2 === 0 ? 48 : 26),
        taken: false
      });
    }
    TOOL_BLOCKS.forEach(function (b) {
      b.hit = false;
      b.bump = 0;
    });
    collectedTools = [];
    unlockedStages = [true, false, false, false, false, false];
  }
  initCollectibles();

  /* DOM References */
  var hudRank = document.getElementById('hud-rank');
  var hudProgressFill = document.getElementById('hud-progress-fill');
  var hudProgressTrack = document.getElementById('hud-progress-track');
  var hudStageCode = document.getElementById('hud-stage-code');
  var hudYear = document.getElementById('hud-year');
  var hudMilestones = document.getElementById('hud-milestones');
  var hudTools = document.getElementById('hud-tools');
  var announcerPill = document.getElementById('announcer-pill');
  var stagePills = document.querySelectorAll('[data-stage-jump]');

  var msTenure = document.getElementById('ms-tenure');
  var msOrg = document.getElementById('ms-org');
  var msRole = document.getElementById('ms-role');
  var msStageTag = document.getElementById('ms-stage-tag');
  var msSummary = document.getElementById('ms-summary');
  var msLearning = document.getElementById('ms-learning');
  var msDeliverables = document.getElementById('ms-deliverables');
  var msActions = document.getElementById('ms-actions');
  var collectedToolsEl = document.getElementById('collected-tools');

  function showAnnouncer(text) {
    if (!announcerPill) return;
    announcerPill.textContent = text;
    announcerPill.classList.add('visible');
    clearTimeout(announcerTimeout);
    announcerTimeout = setTimeout(function () {
      announcerPill.classList.remove('visible');
    }, 1800);
  }

  function renderCollectedTools() {
    if (!collectedToolsEl) return;
    if (collectedTools.length === 0) {
      collectedToolsEl.innerHTML = '<span class="caption-4 empty-tools">Hit overhead ? blocks in the game to collect tools.</span>';
      return;
    }
    collectedToolsEl.innerHTML = collectedTools
      .map(function (t) {
        return '<span class="tool-chip caption-3">' + t + '</span>';
      })
      .join('');
  }

  function updateStageUI(index, announce) {
    var stage = STAGES[index];
    if (!stage) return;
    activeStageIndex = index;

    if (!unlockedStages[index]) {
      unlockedStages[index] = true;
      playTone(523, 0.12, 'triangle', 784);
    }

    var unlockedCount = unlockedStages.filter(Boolean).length;
    var pct = Math.round(((index + 1) / STAGES.length) * 100);

    if (hudRank) hudRank.textContent = stage.rank;
    if (hudProgressFill) hudProgressFill.style.width = pct + '%';
    if (hudProgressTrack) hudProgressTrack.setAttribute('aria-valuenow', String(pct));
    if (hudStageCode) hudStageCode.textContent = stage.code;
    if (hudYear) hudYear.textContent = stage.year;
    if (hudMilestones) hudMilestones.textContent = unlockedCount + ' / ' + STAGES.length;
    if (hudTools) hudTools.textContent = collectedTools.length + ' / ' + TOOL_BLOCKS.length;

    stagePills.forEach(function (pill) {
      pill.setAttribute('aria-selected', String(Number(pill.dataset.stageJump) === index));
    });

    if (msTenure) msTenure.textContent = stage.tenure;
    if (msOrg) msOrg.textContent = stage.org;
    if (msRole) msRole.textContent = stage.role;
    if (msStageTag) msStageTag.textContent = stage.code;
    if (msSummary) msSummary.textContent = stage.summary;
    if (msLearning) msLearning.textContent = stage.learning;

    if (msDeliverables) {
      msDeliverables.innerHTML = stage.deliverables
        .map(function (item) {
          return '<li>' + item + '</li>';
        })
        .join('');
    }

    if (msActions) {
      msActions.innerHTML = stage.actions
        .map(function (act) {
          var cls = act.primary ? 'btn btn-primary button-sm' : 'btn btn-secondary button-sm';
          var tabAttr = act.tab ? ' data-tab-jump="' + act.tab + '"' : '';
          return '<a class="' + cls + '" href="' + act.href + '"' + tabAttr + '>' + act.label + '</a>';
        })
        .join('');
    }

    if (announce) {
      showAnnouncer(stage.code + ' · ' + stage.shortName.toUpperCase());
    }
  }

  function triggerJump() {
    if (player.grounded) {
      player.vy = -12.5;
      player.grounded = false;
      playTone(280, 0.14, 'square', 560);
    }
  }

  function triggerSpark() {
    player.sparkTimer = 18;
    sparks.push({
      x: player.x + player.facing * 20,
      y: player.y - 38,
      vx: player.facing * 7.2,
      vy: -5.2,
      life: 34
    });
    playTone(660, 0.08, 'sawtooth', 880);
  }

  function hitBlock(block) {
    if (block.hit) return;
    block.hit = true;
    block.bump = 10;
    collectedTools.push(block.label);
    if (hudTools) hudTools.textContent = collectedTools.length + ' / ' + TOOL_BLOCKS.length;
    renderCollectedTools();
    popups.push({
      x: block.x,
      y: block.y - 24,
      text: '+ ' + block.label,
      life: 52
    });
    playTone(587, 0.1, 'triangle', 880);
  }

  /* ========================================================================
     4. Canvas Rendering (Fresh Corporate Blueprint + Creative Background Hints)
     ======================================================================== */
  function drawBackground(cam) {
    var w = 960;
    var h = 420;

    // Bright fresh studio surface
    ctx.fillStyle = '#F7F9FC';
    ctx.fillRect(0, 0, w, h);

    // Operational layer: crisp architectural drafting grid
    ctx.strokeStyle = '#E6EBF2';
    ctx.lineWidth = 1;
    var gridOffset = -(cam * 0.2) % 48;
    for (var gx = gridOffset; gx < w; gx += 48) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, GROUND_Y);
      ctx.stroke();
    }
    for (var gy = 48; gy < GROUND_Y; gy += 48) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(w, gy);
      ctx.stroke();
    }

    // Parallax Corporate Skyline + Creative Art Hints (clapperboard, waveform, pen nib, aperture)
    var skyOffset = -(cam * 0.35);
    var buildings = [
      { x: 90, w: 72, h: 120, creative: 'storyboard' },
      { x: 260, w: 96, h: 165, creative: 'wave' },
      { x: 470, w: 68, h: 110, creative: 'clapper' },
      { x: 640, w: 110, h: 180, creative: 'aperture' },
      { x: 860, w: 80, h: 135, creative: 'pen' },
      { x: 1050, w: 92, h: 155, creative: 'storyboard' },
      { x: 1260, w: 84, h: 130, creative: 'wave' },
      { x: 1480, w: 108, h: 175, creative: 'clapper' }
    ];

    buildings.forEach(function (b) {
      var bx = ((b.x + skyOffset) % 1600 + 1600) % 1600 - 140;
      var by = GROUND_Y - b.h;

      // Clean corporate tower silhouette
      ctx.fillStyle = '#EAEFF6';
      ctx.fillRect(bx, by, b.w, b.h);
      ctx.strokeStyle = '#D5DEE9';
      ctx.strokeRect(bx, by, b.w, b.h);

      // Subtle window grid
      ctx.fillStyle = '#FFFFFF';
      for (var wy = by + 14; wy < GROUND_Y - 24; wy += 18) {
        for (var wx = bx + 10; wx < bx + b.w - 14; wx += 16) {
          ctx.fillRect(wx, wy, 8, 10);
        }
      }

      // Creative art hint floating softly above tower
      var cx = bx + b.w / 2;
      var cy = by - 34;
      ctx.save();
      ctx.strokeStyle = '#9FB4C9';
      ctx.fillStyle = '#D8FAEC';
      ctx.lineWidth = 1.5;

      if (b.creative === 'clapper') {
        ctx.fillRect(cx - 16, cy - 10, 32, 22);
        ctx.strokeRect(cx - 16, cy - 10, 32, 22);
        ctx.beginPath();
        ctx.moveTo(cx - 16, cy - 3);
        ctx.lineTo(cx + 16, cy - 3);
        ctx.stroke();
      } else if (b.creative === 'aperture') {
        ctx.beginPath();
        ctx.arc(cx, cy, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, 5, 0, Math.PI * 2);
        ctx.stroke();
      } else if (b.creative === 'wave') {
        ctx.beginPath();
        for (var i = -18; i <= 18; i += 6) {
          var wh = i % 12 === 0 ? 10 : 5;
          ctx.moveTo(cx + i, cy - wh);
          ctx.lineTo(cx + i, cy + wh);
        }
        ctx.stroke();
      } else if (b.creative === 'storyboard') {
        ctx.fillRect(cx - 18, cy - 11, 36, 22);
        ctx.strokeRect(cx - 18, cy - 11, 36, 22);
        ctx.beginPath();
        ctx.moveTo(cx - 6, cy - 11);
        ctx.lineTo(cx - 6, cy + 11);
        ctx.moveTo(cx + 6, cy - 11);
        ctx.lineTo(cx + 6, cy + 11);
        ctx.stroke();
      } else {
        // Creative bezier handle curve
        ctx.beginPath();
        ctx.moveTo(cx - 18, cy + 6);
        ctx.quadraticCurveTo(cx, cy - 16, cx + 18, cy + 6);
        ctx.stroke();
        ctx.fillRect(cx - 3, cy - 10, 6, 6);
        ctx.strokeRect(cx - 3, cy - 10, 6, 6);
      }
      ctx.restore();
    });
  }

  function drawGround(cam) {
    // Ground corporate walkway + mint track strip
    ctx.fillStyle = '#181818';
    ctx.fillRect(0, GROUND_Y, 960, 76);

    ctx.fillStyle = '#5EE0AB';
    ctx.fillRect(0, GROUND_Y, 960, 4);

    // Milestone distance ticks in Geist Mono
    ctx.fillStyle = '#757575';
    ctx.font = '500 11px "Geist Mono", monospace';
    for (var tx = 100; tx < WORLD_WIDTH; tx += 120) {
      var sx = tx - cam;
      if (sx > -40 && sx < 1000) {
        ctx.fillRect(sx, GROUND_Y + 12, 1, 8);
      }
    }
  }

  function drawMilestones(cam) {
    STAGES.forEach(function (stage, idx) {
      var sx = stage.x - cam;
      if (sx < -140 || sx > 1100) return;

      var isReached = unlockedStages[idx];
      var isActive = activeStageIndex === idx;

      // Mario flagpole + Tekken corporate stage banner
      ctx.fillStyle = isReached ? '#116D4A' : '#9B9B9B';
      ctx.fillRect(sx - 2, GROUND_Y - 122, 4, 122);

      // Flag top orb
      ctx.beginPath();
      ctx.arc(sx, GROUND_Y - 126, 6, 0, Math.PI * 2);
      ctx.fillStyle = isActive ? '#5EE0AB' : '#181818';
      ctx.fill();

      // Stage Banner
      var bannerW = 132;
      var bannerH = 44;
      var bx = sx + 4;
      var by = GROUND_Y - 118;

      ctx.fillStyle = isActive ? '#181818' : '#FFFFFF';
      ctx.fillRect(bx, by, bannerW, bannerH);
      ctx.strokeStyle = isActive ? '#5EE0AB' : '#D1D1D1';
      ctx.lineWidth = isActive ? 2 : 1;
      ctx.strokeRect(bx, by, bannerW, bannerH);

      ctx.fillStyle = isActive ? '#5EE0AB' : '#116D4A';
      ctx.font = '600 10px "Geist Mono", monospace';
      ctx.fillText(stage.code + ' · ' + stage.year, bx + 8, by + 16);

      ctx.fillStyle = isActive ? '#FFFFFF' : '#181818';
      ctx.font = '600 12px "Geist", sans-serif';
      ctx.fillText(stage.shortName, bx + 8, by + 34);
    });
  }

  function drawBlocksAndCoins(cam) {
    // Question blocks (Tools)
    TOOL_BLOCKS.forEach(function (b) {
      if (b.bump > 0) b.bump -= 1;
      var sx = b.x - cam;
      var sy = b.y - b.bump;
      if (sx < -60 || sx > 1020) return;

      ctx.fillStyle = b.hit ? '#E8E8E8' : '#181818';
      ctx.fillRect(sx - 18, sy - 18, 36, 36);
      ctx.strokeStyle = b.hit ? '#B0B0B0' : '#5EE0AB';
      ctx.lineWidth = 2;
      ctx.strokeRect(sx - 18, sy - 18, 36, 36);

      ctx.fillStyle = b.hit ? '#757575' : '#5EE0AB';
      ctx.font = '600 16px "Geist Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(b.hit ? '✓' : '?', sx, sy + 6);
      ctx.textAlign = 'left';

      if (b.hit) {
        ctx.fillStyle = '#3D3D3D';
        ctx.font = '500 10px "Geist Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(b.label, sx, sy - 24);
        ctx.textAlign = 'left';
      }
    });

    // Idea Coins
    var pulse = Math.sin(Date.now() * 0.006) * 2;
    coins.forEach(function (c) {
      if (c.taken) return;
      var sx = c.x - cam;
      if (sx < -20 || sx > 980) return;
      ctx.beginPath();
      ctx.arc(sx, c.y + pulse, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#5EE0AB';
      ctx.fill();
      ctx.strokeStyle = '#116D4A';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
  }

  function drawCharacter(cam) {
    var sx = player.x - cam;
    var sy = player.y;
    var walkOffset = player.grounded && Math.abs(player.vx) > 0.3 ? Math.sin(player.walkPhase) * 5 : 0;

    ctx.save();
    ctx.translate(sx, sy);
    ctx.scale(player.facing, 1);

    // Shadow on ground
    var shadowScale = Math.max(0.4, 1 - (GROUND_Y - sy) / 140);
    ctx.fillStyle = 'rgba(24, 24, 24, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, GROUND_Y - sy + 2, 16 * shadowScale, 4 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legs (animated stride)
    ctx.fillStyle = '#272727';
    ctx.fillRect(-8 + walkOffset, -18, 6, 16);
    ctx.fillRect(2 - walkOffset, -18, 6, 16);

    // Mint accent sneakers
    ctx.fillStyle = '#5EE0AB';
    ctx.fillRect(-9 + walkOffset, -4, 9, 4);
    ctx.fillRect(1 - walkOffset, -4, 9, 4);

    // Smart corporate jacket / dark shirt torso
    ctx.fillStyle = '#181818';
    ctx.fillRect(-11, -40, 22, 23);

    // Crisp shirt collar accent
    ctx.fillStyle = '#5EE0AB';
    ctx.fillRect(-3, -40, 6, 6);

    // Arm swinging
    ctx.fillStyle = '#313131';
    ctx.fillRect(-14 - walkOffset * 0.6, -37, 5, 14);
    ctx.fillRect(9 + walkOffset * 0.6, -37, 5, 14);

    // Head
    ctx.fillStyle = '#D9A784';
    ctx.fillRect(-9, -58, 18, 18);

    // Hair & neat beard (matching Karan's portrait!)
    ctx.fillStyle = '#181818';
    ctx.fillRect(-10, -61, 20, 6);
    ctx.fillRect(-10, -56, 3, 5);
    ctx.fillRect(-9, -45, 18, 5);

    // Eyes
    ctx.fillStyle = '#181818';
    ctx.fillRect(1, -53, 3, 3);
    ctx.fillRect(6, -53, 3, 3);

    // Idea Spark pose glow
    if (player.sparkTimer > 0) {
      ctx.strokeStyle = '#5EE0AB';
      ctx.lineWidth = 2;
      ctx.strokeRect(-15, -64, 30, 64);
    }

    ctx.restore();

    // Name tag above Karan
    ctx.fillStyle = '#181818';
    ctx.font = '600 10px "Geist Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('KARAN', sx, sy - 68);
    ctx.textAlign = 'left';
  }

  function drawSparksAndPopups(cam) {
    sparks.forEach(function (s) {
      var sx = s.x - cam;
      ctx.fillStyle = '#116D4A';
      ctx.beginPath();
      ctx.arc(sx, s.y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#5EE0AB';
      ctx.beginPath();
      ctx.arc(sx, s.y, 3, 0, Math.PI * 2);
      ctx.fill();
    });

    popups.forEach(function (p) {
      var sx = p.x - cam;
      ctx.fillStyle = '#116D4A';
      ctx.font = '600 12px "Geist Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(p.text, sx, p.y);
      ctx.textAlign = 'left';
    });
  }

  /* ========================================================================
     5. Game Loop
     ======================================================================== */
  function step() {
    if (!ctx) return;

    // Horizontal movement
    var moveDir = 0;
    if (keys.left) moveDir -= 1;
    if (keys.right) moveDir += 1;

    if (moveDir !== 0) {
      autoWalkTargetX = null;
      autoTourActive = false;
      autoTourPause = 0;
      updateAutoTourButton();
      player.vx = moveDir * 5.2;
      player.facing = moveDir;
      player.walkPhase += 0.28;
    } else if (autoTourPause > 0) {
      autoTourPause -= 1;
      player.vx = 0;
      if (autoTourPause === 0 && autoTourActive) {
        var nextTourIdx = activeStageIndex + 1;
        if (nextTourIdx < STAGES.length) {
          autoWalkTargetX = STAGES[nextTourIdx].x;
        } else {
          autoTourActive = false;
          updateAutoTourButton();
        }
      }
    } else if (autoWalkTargetX !== null) {
      var diff = autoWalkTargetX - player.x;
      if (Math.abs(diff) < 6) {
        player.x = autoWalkTargetX;
        player.vx = 0;
        autoWalkTargetX = null;
        if (autoTourActive) {
          autoTourPause = 90;
        }
      } else {
        var dir = diff > 0 ? 1 : -1;
        player.vx = dir * 5.6;
        player.facing = dir;
        player.walkPhase += 0.3;
      }
    } else {
      player.vx *= 0.72;
      if (Math.abs(player.vx) < 0.1) player.vx = 0;
    }

    player.x = Math.max(40, Math.min(WORLD_WIDTH - 40, player.x + player.vx));

    // Gravity
    player.vy += 0.62;
    player.y += player.vy;
    if (player.y >= GROUND_Y) {
      player.y = GROUND_Y;
      player.vy = 0;
      player.grounded = true;
    }

    if (player.sparkTimer > 0) player.sparkTimer -= 1;

    // Head-bump Tool Blocks (Mario style)
    TOOL_BLOCKS.forEach(function (b) {
      if (!b.hit && Math.abs(player.x - b.x) < 28 && player.y - 58 <= b.y + 18 && player.y >= b.y - 10 && player.vy < 0) {
        hitBlock(b);
        player.vy = 2;
      }
    });

    // Spark projectiles can also trigger Tool Blocks
    for (var si = sparks.length - 1; si >= 0; si--) {
      var sp = sparks[si];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.life -= 1;
      TOOL_BLOCKS.forEach(function (b) {
        if (!b.hit && Math.abs(sp.x - b.x) < 24 && Math.abs(sp.y - b.y) < 24) {
          hitBlock(b);
          sp.life = 0;
        }
      });
      if (sp.life <= 0) sparks.splice(si, 1);
    }

    // Collect Idea Coins
    coins.forEach(function (c) {
      if (!c.taken && Math.abs(player.x - c.x) < 24 && Math.abs(player.y - 30 - c.y) < 30) {
        c.taken = true;
        popups.push({ x: c.x, y: c.y - 12, text: '+ IDEA', life: 36 });
        playTone(880, 0.08, 'sine', 1174);
      }
    });

    // Popups decay
    for (var pi = popups.length - 1; pi >= 0; pi--) {
      popups[pi].y -= 0.7;
      popups[pi].life -= 1;
      if (popups[pi].life <= 0) popups.splice(pi, 1);
    }

    // Check closest Milestone Gate
    var nearestIndex = activeStageIndex;
    var nearestDist = Infinity;
    STAGES.forEach(function (st, idx) {
      var d = Math.abs(player.x - st.x);
      if (d < 85 && d < nearestDist) {
        nearestDist = d;
        nearestIndex = idx;
      }
    });
    if (nearestIndex !== activeStageIndex) {
      updateStageUI(nearestIndex, true);
    }

    // Smooth camera follow
    var targetCam = Math.max(0, Math.min(WORLD_WIDTH - 960, player.x - 360));
    cameraX += (targetCam - cameraX) * 0.14;

    // Render frame
    drawBackground(cameraX);
    drawGround(cameraX);
    drawMilestones(cameraX);
    drawBlocksAndCoins(cameraX);
    drawCharacter(cameraX);
    drawSparksAndPopups(cameraX);

    requestAnimationFrame(step);
  }

  if (ctx) {
    updateStageUI(0, false);
    renderCollectedTools();
    requestAnimationFrame(step);
  }

  /* ========================================================================
     6. Keyboard, Touch, Auto Tour & Reset Bindings
     ======================================================================== */
  window.addEventListener('keydown', function (e) {
    var tag = document.activeElement ? document.activeElement.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      keys.left = true;
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      keys.right = true;
    } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
      if (document.activeElement === canvas || window.scrollY < 1000) {
        e.preventDefault();
        triggerJump();
      }
    } else if (e.key === 'f' || e.key === 'F') {
      triggerSpark();
    } else if (e.key >= '1' && e.key <= '6') {
      var idx = Number(e.key) - 1;
      autoTourActive = false;
      autoTourPause = 0;
      updateAutoTourButton();
      autoWalkTargetX = STAGES[idx].x;
    }
  });

  window.addEventListener('keyup', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      keys.left = false;
    } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      keys.right = false;
    }
  });

  function bindHoldButton(el, dirKey) {
    if (!el) return;
    var start = function (e) {
      e.preventDefault();
      keys[dirKey] = true;
      el.classList.add('pressed');
    };
    var end = function () {
      keys[dirKey] = false;
      el.classList.remove('pressed');
    };
    el.addEventListener('mousedown', start);
    el.addEventListener('touchstart', start, { passive: false });
    window.addEventListener('mouseup', end);
    window.addEventListener('touchend', end);
  }

  bindHoldButton(document.getElementById('ctrl-left'), 'left');
  bindHoldButton(document.getElementById('ctrl-right'), 'right');

  var ctrlJump = document.getElementById('ctrl-jump');
  if (ctrlJump) ctrlJump.addEventListener('click', triggerJump);

  var ctrlSpark = document.getElementById('ctrl-spark');
  if (ctrlSpark) ctrlSpark.addEventListener('click', triggerSpark);

  if (canvas) {
    canvas.addEventListener('click', function (e) {
      var rect = canvas.getBoundingClientRect();
      var clickWorldX = ((e.clientX - rect.left) / rect.width) * 960 + cameraX;
      autoTourActive = false;
      autoTourPause = 0;
      updateAutoTourButton();
      autoWalkTargetX = Math.max(40, Math.min(WORLD_WIDTH - 40, clickWorldX));
    });
  }

  stagePills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      var idx = Number(pill.dataset.stageJump);
      autoTourActive = false;
      autoTourPause = 0;
      updateAutoTourButton();
      autoWalkTargetX = STAGES[idx].x;
    });
  });

  var autoTourBtn = document.getElementById('auto-tour-btn');
  function updateAutoTourButton() {
    if (!autoTourBtn) return;
    autoTourBtn.setAttribute('aria-pressed', String(autoTourActive));
    autoTourBtn.textContent = autoTourActive ? 'Touring...' : 'Auto tour';
  }
  if (autoTourBtn) {
    autoTourBtn.addEventListener('click', function () {
      autoTourActive = !autoTourActive;
      if (autoTourActive) {
        var next = Math.min(STAGES.length - 1, activeStageIndex + 1);
        if (activeStageIndex === STAGES.length - 1) {
          player.x = 110;
          next = 0;
        }
        autoWalkTargetX = STAGES[next].x;
      } else {
        autoWalkTargetX = null;
      }
      updateAutoTourButton();
    });
  }

  var soundToggleBtn = document.getElementById('sound-toggle-btn');
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', function () {
      soundEnabled = !soundEnabled;
      soundToggleBtn.setAttribute('aria-pressed', String(soundEnabled));
      soundToggleBtn.textContent = soundEnabled ? 'Sound: On' : 'Sound: Off';
      if (soundEnabled) playTone(523, 0.1, 'triangle', 784);
    });
  }

  var resetBtn = document.getElementById('reset-game-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      player.x = 110;
      player.y = GROUND_Y;
      player.vx = 0;
      player.vy = 0;
      player.facing = 1;
      autoWalkTargetX = null;
      autoTourActive = false;
      autoTourPause = 0;
      updateAutoTourButton();
      initCollectibles();
      renderCollectedTools();
      updateStageUI(0, true);
    });
  }

  /* ========================================================================
     7. Mobile Drawer, Social Galleries, Tagline Reveal, Lightbox & Form
     ======================================================================== */
  var menuToggle = document.getElementById('menu-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.classList.toggle('open', isOpen);
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      setDrawerOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setDrawerOpen(false);
      });
    });
  }

  function attachImageFallback(img, fallbackLabel) {
    img.addEventListener('error', function () {
      var fallback = document.createElement('div');
      fallback.className = 'img-fallback caption-2';
      fallback.textContent = fallbackLabel || img.alt || 'Visual unavailable';
      if (img.parentNode) img.parentNode.replaceChild(fallback, img);
    });
  }

  document.querySelectorAll('img[data-fallback]').forEach(function (img) {
    attachImageFallback(img, img.dataset.fallback);
  });

  document.querySelectorAll('.social-grid[data-prefix]').forEach(function (grid) {
    var prefix = grid.dataset.prefix;
    var brand = grid.dataset.brand || 'Brand';
    var count = parseInt(grid.dataset.count, 10);
    for (var i = 1; i <= count; i++) {
      var src = prefix + i + '.jpg';
      var alt = brand + ' social post ' + i;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'social-tile';
      btn.dataset.zoomSrc = src;
      btn.dataset.zoomAlt = alt;

      var img = document.createElement('img');
      img.src = src;
      img.alt = alt;
      img.loading = 'lazy';
      attachImageFallback(img, alt);

      btn.appendChild(img);
      grid.appendChild(btn);
    }
  });

  var tabButtons = document.querySelectorAll('[data-tab]');
  var tabPanels = document.querySelectorAll('[role="tabpanel"]');

  function activateTab(tabId) {
    tabButtons.forEach(function (btn) {
      btn.setAttribute('aria-selected', String(btn.dataset.tab === tabId));
    });
    tabPanels.forEach(function (panel) {
      panel.hidden = panel.id !== 'panel-' + tabId;
    });
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activateTab(btn.dataset.tab);
    });
  });

  document.addEventListener('click', function (e) {
    var tabJump = e.target.closest('[data-tab-jump]');
    if (tabJump) {
      activateTab(tabJump.dataset.tabJump);
    }
  });

  var revealIo = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealIo.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach(function (el) {
    revealIo.observe(el);
  });

  var taglineEl = document.querySelector('[data-tagline]');
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (taglineEl) {
    var parts = taglineEl.innerHTML.split(/<br\s*\/?>/i);
    taglineEl.innerHTML = parts
      .map(function (line) {
        return line
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .map(function (w) {
            return '<span class="tagline-word">' + w + '</span>';
          })
          .join(' ');
      })
      .join('<br>');

    var wordSpans = taglineEl.querySelectorAll('.tagline-word');
    if (prefersReduced) {
      wordSpans.forEach(function (s) {
        s.classList.add('active');
      });
    } else {
      var ticking = false;
      var updateTagline = function () {
        var r = taglineEl.getBoundingClientRect();
        var start = window.innerHeight * 0.88;
        var end = window.innerHeight * 0.38;
        var p = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
        wordSpans.forEach(function (s, idx) {
          s.classList.toggle('active', p >= (idx + 1) / wordSpans.length);
        });
        ticking = false;
      };
      window.addEventListener(
        'scroll',
        function () {
          if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateTagline);
          }
        },
        { passive: true }
      );
      updateTagline();
    }
  }

  var navLinks = document.querySelectorAll('.nav-link');
  var sectionIo = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var targetHref = '#' + entry.target.id;
          navLinks.forEach(function (link) {
            link.setAttribute('aria-current', link.getAttribute('href') === targetHref ? 'true' : 'false');
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );
  ['journey', 'work', 'resume', 'contact'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) sectionIo.observe(el);
  });

  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');
  var lastFocused = null;

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = alt;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  document.addEventListener('click', function (e) {
    var zoomTrigger = e.target.closest('[data-zoom-src]');
    if (zoomTrigger) openLightbox(zoomTrigger.dataset.zoomSrc, zoomTrigger.dataset.zoomAlt || 'Portfolio visual');
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeLightbox();
      setDrawerOpen(false);
    }
  });

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var val = btn.dataset.copy;
      var label = btn.dataset.copyLabel || 'Value';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(function () {
          var prev = btn.textContent;
          btn.textContent = label + ' copied';
          setTimeout(function () {
            btn.textContent = prev;
          }, 2000);
        });
      }
    });
  });

  var briefForm = document.getElementById('brief-form');
  if (briefForm) {
    briefForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nameInput = document.getElementById('sender-name');
      var emailInput = document.getElementById('sender-email');
      var briefInput = document.getElementById('sender-brief');
      var errName = document.getElementById('error-name');
      var errEmail = document.getElementById('error-email');
      var errBrief = document.getElementById('error-brief');
      var statusEl = document.getElementById('form-status');

      var valid = true;
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nameInput.value.trim()) {
        errName.textContent = 'Enter your name so I know who is writing.';
        nameInput.setAttribute('aria-invalid', 'true');
        valid = false;
      } else {
        errName.textContent = '';
        nameInput.removeAttribute('aria-invalid');
      }

      if (!emailRegex.test(emailInput.value.trim())) {
        errEmail.textContent = 'Enter a valid email address.';
        emailInput.setAttribute('aria-invalid', 'true');
        valid = false;
      } else {
        errEmail.textContent = '';
        emailInput.removeAttribute('aria-invalid');
      }

      if (!briefInput.value.trim()) {
        errBrief.textContent = 'Share a short note on what we are building.';
        briefInput.setAttribute('aria-invalid', 'true');
        valid = false;
      } else {
        errBrief.textContent = '';
        briefInput.removeAttribute('aria-invalid');
      }

      if (!valid) return;

      var subject = encodeURIComponent('Project brief from ' + nameInput.value.trim());
      var body = encodeURIComponent(
        'Name: ' + nameInput.value.trim() + '\nEmail: ' + emailInput.value.trim() + '\n\nBrief:\n' + briefInput.value.trim()
      );
      window.location.href = 'mailto:aryak42@gmail.com?subject=' + subject + '&body=' + body;

      statusEl.textContent = 'Email draft prepared for ' + nameInput.value.trim() + '.';
      statusEl.hidden = false;
      briefForm.reset();
    });
  }
})();
