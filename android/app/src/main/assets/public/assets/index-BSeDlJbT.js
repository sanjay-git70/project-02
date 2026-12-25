(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e={users:`lowspark_users_v1`,session:`lowspark_session_v1`,prefs:`lowspark_prefs_v1`,savedPrefix:`lowspark_saved_v1_`,logsPrefix:`lowspark_logs_v1_`},t=`maya@lowspark.app`,n=`LowSalt2026`;function r(){let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function i(e){let t=5381,n=String(e);for(let e=0;e<n.length;e+=1)t=t*33^n.charCodeAt(e);return`ls_${(t>>>0).toString(16)}`}function a(e,t){try{let n=window.localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}function o(e,t){try{return window.localStorage.setItem(e,JSON.stringify(t)),!0}catch{return!1}}function s(){let s=a(e.users,[]);if(Array.isArray(s)&&s.length>0)return;let c={id:`usr_demo_maya`,name:`Maya Lin`,email:t,passwordHash:i(n),dailyLimitMg:1500,preference:`Heart-healthy, fresh herbs over salt`,createdAt:new Date().toISOString()};o(e.users,[c]),o(`${e.savedPrefix}${c.id}`,[`citrus-berry-oats`,`herb-baked-lemon-salmon`]),o(`${e.logsPrefix}${c.id}`,{date:r(),entries:[{entryId:`seed_1`,mealId:`citrus-berry-oats`,title:`Citrus Berry Steel-Cut Oats`,category:`breakfast`,servings:1,sodiumMg:24,loggedAt:new Date().toISOString()}]})}function c(){return s(),a(e.users,[])}function l(t){return o(e.users,t)}function u(t){return o(e.session,{userId:t,startedAt:new Date().toISOString()})}function d(){return{theme:`light`,unit:`mg`,simulateError:!1,...a(e.prefs,{})}}function f(t){let n={...d(),...t};return o(e.prefs,n),n}function p(t){return t?a(`${e.savedPrefix}${t}`,[]):[]}function m(t){if(!t)return[];let n=a(`${e.logsPrefix}${t}`,null),i=r();return!n||n.date!==i||!Array.isArray(n.entries)?[]:n.entries}function h({email:e,password:t}){let n=String(e||``).trim().toLowerCase(),r=c().find(e=>e.email.toLowerCase()===n);return!r||r.passwordHash!==i(t)?{ok:!1,error:`Incorrect email or password. Try the demo account below or create a new profile.`}:(u(r.id),{ok:!0,user:r})}function g({name:e,email:t,password:n,dailyLimitMg:r=1500}){let a=String(e||``).trim(),o=String(t||``).trim().toLowerCase(),s=c();if(s.some(e=>e.email.toLowerCase()===o))return{ok:!1,error:`An account with this email already exists. Try signing in instead.`};let d={id:`usr_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,name:a,email:o,passwordHash:i(n),dailyLimitMg:Number(r)||1500,preference:`Fresh herbs, citrus, and no-salt seasonings`,createdAt:new Date().toISOString()};return l([...s,d]),u(d.id),{ok:!0,user:d}}var _=[{id:`citrus-berry-oats`,title:`Citrus Berry Steel-Cut Oats`,category:`breakfast`,prepMinutes:20,calories:340,servingsBase:1,sodiumMg:24,image:`/src/assets/images/meal_berry_oats_1798204554349.jpg`,illustrationIcon:`bowl`,summary:`Warm steel-cut oats brightened with fresh orange zest, blueberries, strawberries, and toasted almonds.`,ingredients:[{item:`Steel-cut oats, dry`,amount:.5,unit:`cup`,sodiumMg:4},{item:`Water or unsalted almond milk`,amount:1.5,unit:`cups`,sodiumMg:12},{item:`Fresh blueberries`,amount:.5,unit:`cup`,sodiumMg:1},{item:`Fresh strawberries, sliced`,amount:.5,unit:`cup`,sodiumMg:1},{item:`Unsalted slivered almonds`,amount:2,unit:`tbsp`,sodiumMg:2},{item:`Orange zest and fresh mint`,amount:1,unit:`tsp`,sodiumMg:0},{item:`Ground cinnamon`,amount:.25,unit:`tsp`,sodiumMg:4}],steps:[`Bring water or unsalted almond milk to a gentle simmer in a small saucepan.`,`Stir in steel-cut oats and cinnamon, reduce heat to low, and simmer uncovered for 15–18 minutes, stirring occasionally.`,`Toast slivered almonds in a dry skillet over medium heat for 2 minutes until fragrant.`,`Spoon oats into a warmed bowl and top with berries, orange zest, almonds, and fresh mint leaves.`],tip:`Orange zest and cinnamon add aromatic sweetness so you need zero salt and less sugar.`},{id:`herb-avocado-poached-egg`,title:`Dill Avocado & Poached Eggs`,category:`breakfast`,prepMinutes:12,calories:390,servingsBase:1,sodiumMg:195,image:`/src/assets/images/meal_avocado_egg_1798204554621.jpg`,illustrationIcon:`egg`,summary:`Soft-poached eggs over mashed avocado, lemon zest, and dill on low-sodium seeded whole-grain toast.`,ingredients:[{item:`Low-sodium whole-grain bread`,amount:1,unit:`slice`,sodiumMg:45},{item:`Large eggs`,amount:2,unit:`eggs`,sodiumMg:140},{item:`Ripe avocado`,amount:.5,unit:`whole`,sodiumMg:5},{item:`Fresh lemon juice and zest`,amount:1,unit:`tsp`,sodiumMg:0},{item:`Fresh dill and microgreens`,amount:2,unit:`tbsp`,sodiumMg:3},{item:`Cracked black pepper`,amount:.25,unit:`tsp`,sodiumMg:2}],steps:[`Bring a shallow pan of water to a bare simmer and add a splash of white vinegar (no salt needed).`,`Crack each egg into a small cup, slide gently into the water, and poach for 3 minutes until whites set.`,`Mash avocado with lemon juice, half the dill, and cracked black pepper.`,`Toast bread until crisp, spread with avocado, top with poached eggs, remaining herbs, and lemon zest.`],tip:`Check the bread label for loaves under 80 mg sodium per slice—regular bread can add over 200 mg alone.`},{id:`ginger-mango-chia`,title:`Ginger Mango Chia Bowl`,category:`breakfast`,prepMinutes:10,calories:310,servingsBase:1,sodiumMg:62,image:null,illustrationIcon:`citrus`,summary:`Chilled chia pudding made with plain unsalted yogurt, ripe mango, grated ginger, and lime.`,ingredients:[{item:`Chia seeds`,amount:3,unit:`tbsp`,sodiumMg:6},{item:`Plain unsalted Greek yogurt`,amount:.5,unit:`cup`,sodiumMg:44},{item:`Unsweetened coconut milk beverage`,amount:.5,unit:`cup`,sodiumMg:8},{item:`Ripe mango, diced`,amount:.5,unit:`cup`,sodiumMg:2},{item:`Fresh ginger, finely grated`,amount:.5,unit:`tsp`,sodiumMg:1},{item:`Lime zest and unsalted pumpkin seeds`,amount:1,unit:`tbsp`,sodiumMg:1}],steps:[`Whisk chia seeds, coconut milk beverage, yogurt, and grated ginger in a jar until smooth.`,`Cover and chill at least 4 hours or overnight so the chia seeds thicken evenly.`,`Top with diced mango, fresh lime zest, and unsalted pumpkin seeds just before serving.`],tip:`Fresh ginger and lime zest wake up morning flavors without relying on salted toppings.`},{id:`cardamom-apple-buckwheat`,title:`Cardamom Apple Buckwheat Cakes`,category:`breakfast`,prepMinutes:18,calories:360,servingsBase:1,sodiumMg:78,image:null,illustrationIcon:`leaf`,summary:`Griddle cakes built with buckwheat flour, grated apple, cardamom, and low-sodium baking powder.`,ingredients:[{item:`Buckwheat flour`,amount:.5,unit:`cup`,sodiumMg:7},{item:`Low-sodium baking powder`,amount:1,unit:`tsp`,sodiumMg:2},{item:`Egg white`,amount:1,unit:`large`,sodiumMg:55},{item:`Unsalted milk`,amount:.35,unit:`cup`,sodiumMg:12},{item:`Crisp apple, grated`,amount:.5,unit:`cup`,sodiumMg:1},{item:`Ground cardamom`,amount:.25,unit:`tsp`,sodiumMg:1}],steps:[`Stir buckwheat flour, low-sodium baking powder, and cardamom in a mixing bowl.`,`Whisk egg white with milk and fold in grated apple until just combined.`,`Cook small ladlefuls on a lightly oiled nonstick skillet over medium heat for 2–3 minutes per side.`,`Serve warm with extra sliced apple or a teaspoon of pure maple syrup.`],tip:`Switching to sodium-free baking powder cuts 250+ mg of sodium compared to standard pancake mixes.`},{id:`mediterranean-harvest-bowl`,title:`Farro & Chickpea Harvest Bowl`,category:`lunch`,prepMinutes:15,calories:440,servingsBase:1,sodiumMg:138,image:`/src/assets/images/meal_harvest_bowl_1798204551639.jpg`,illustrationIcon:`bowl`,summary:`Nutty farro, spiced crispy chickpeas, cucumber, cherry tomatoes, spinach, and lemon-tahini drizzle.`,ingredients:[{item:`Cooked farro (unsalted water)`,amount:.75,unit:`cup`,sodiumMg:5},{item:`No-salt-added chickpeas, rinsed`,amount:.5,unit:`cup`,sodiumMg:18},{item:`Baby spinach`,amount:1,unit:`cup`,sodiumMg:24},{item:`Cucumber and cherry tomatoes`,amount:1,unit:`cup`,sodiumMg:9},{item:`Tahini`,amount:1.5,unit:`tbsp`,sodiumMg:18},{item:`Fresh parsley and garlic powder`,amount:2,unit:`tbsp`,sodiumMg:4},{item:`Roasted paprika + lemon juice`,amount:1,unit:`tbsp`,sodiumMg:60}],steps:[`Toss rinsed chickpeas with smoked paprika, garlic powder, and a teaspoon of olive oil.`,`Roast or pan-crisp chickpeas at 200°C (400°F) for 12 minutes until golden.`,`Whisk tahini, lemon juice, and 2 tablespoons warm water until pourable.`,`Layer spinach, farro, diced cucumber, halved tomatoes, and chickpeas in a bowl. Drizzle with tahini and top with chopped parsley.`],tip:`Choosing no-salt-added chickpeas and rinsing them well cuts sodium by more than 85%.`},{id:`herb-baked-lemon-salmon`,title:`Herb-Baked Lemon Salmon`,category:`lunch`,prepMinutes:22,calories:465,servingsBase:1,sodiumMg:112,image:`/src/assets/images/meal_lemon_salmon_1798204556248.jpg`,illustrationIcon:`fish`,summary:`Wild salmon roasted with fresh thyme and charred lemon beside steamed broccolini and fluffy quinoa.`,ingredients:[{item:`Wild salmon fillet`,amount:140,unit:`g`,sodiumMg:78},{item:`Broccolini florets`,amount:1,unit:`cup`,sodiumMg:26},{item:`Cooked quinoa (unsalted)`,amount:.75,unit:`cup`,sodiumMg:6},{item:`Fresh thyme sprigs`,amount:3,unit:`sprigs`,sodiumMg:1},{item:`Lemon slices and olive oil`,amount:1,unit:`tbsp`,sodiumMg:0},{item:`Cracked black pepper`,amount:.25,unit:`tsp`,sodiumMg:1}],steps:[`Heat oven to 200°C (400°F). Pat salmon dry and brush with olive oil, thyme leaves, and black pepper.`,`Top fillet with thin lemon slices and roast for 12–14 minutes until salmon flakes gently.`,`Steam broccolini over simmering water for 4 minutes until crisp-tender.`,`Plate salmon alongside broccolini and warm quinoa, finishing with a squeeze of roasted lemon.`],tip:`Broiling the lemon slice for 1 minute adds deep savory brightness with no added salt.`},{id:`smoky-pepper-turkey-wrap`,title:`Smoky Pepper Turkey Lettuce Wraps`,category:`lunch`,prepMinutes:14,calories:350,servingsBase:1,sodiumMg:168,image:null,illustrationIcon:`leaf`,summary:`Pan-seared ground turkey tossed with cumin, bell pepper, scallions, and crunchy romaine cups.`,ingredients:[{item:`Lean ground turkey (unseasoned)`,amount:130,unit:`g`,sodiumMg:88},{item:`Romaine lettuce leaves`,amount:4,unit:`leaves`,sodiumMg:12},{item:`Red bell pepper, diced`,amount:.5,unit:`cup`,sodiumMg:3},{item:`Scallions and cilantro`,amount:.25,unit:`cup`,sodiumMg:6},{item:`Unsalted plain yogurt`,amount:2,unit:`tbsp`,sodiumMg:15},{item:`Cumin, oregano, lime juice`,amount:1,unit:`tsp`,sodiumMg:4},{item:`No-salt tomato paste`,amount:1,unit:`tbsp`,sodiumMg:40}],steps:[`Cook unseasoned ground turkey in a lightly oiled skillet over medium-high heat for 5–6 minutes.`,`Add diced bell pepper, cumin, oregano, and tomato paste; sauté 3 minutes more.`,`Remove from heat and stir in lime juice and chopped scallions.`,`Spoon into crisp romaine cups and top with unsalted yogurt and fresh cilantro.`],tip:`Fresh ground turkey instead of deli turkey slices saves 600–800 mg of sodium per lunch.`},{id:`cucumber-mint-soba`,title:`Sesame Citrus Buckwheat Salad`,category:`lunch`,prepMinutes:15,calories:380,servingsBase:1,sodiumMg:92,image:null,illustrationIcon:`citrus`,summary:`Chilled noodles dressed in rice vinegar, toasted sesame oil, orange juice, ginger, and snap peas.`,ingredients:[{item:`Sodium-free 100% buckwheat noodles`,amount:75,unit:`g`,sodiumMg:12},{item:`Sugar snap peas, sliced`,amount:.75,unit:`cup`,sodiumMg:4},{item:`English cucumber, julienned`,amount:.5,unit:`cup`,sodiumMg:2},{item:`Fresh mint and basil`,amount:.25,unit:`cup`,sodiumMg:3},{item:`Unseasoned rice vinegar`,amount:1.5,unit:`tbsp`,sodiumMg:1},{item:`Toasted sesame oil`,amount:2,unit:`tsp`,sodiumMg:0},{item:`Low-sodium tamari`,amount:.5,unit:`tsp`,sodiumMg:70}],steps:[`Boil buckwheat noodles in unsalted water per package instructions, then rinse well under cold water.`,`Blanch snap peas for 45 seconds and cool quickly under cold water.`,`Whisk rice vinegar, sesame oil, orange juice, grated ginger, and half a teaspoon of low-sodium tamari.`,`Toss chilled noodles, snap peas, cucumber, and fresh herbs with the dressing just before eating.`],tip:`A splash of unseasoned rice vinegar and toasted sesame oil delivers deep savory flavor with minimal tamari.`},{id:`lemon-rosemary-chicken`,title:`Lemon-Rosemary Chicken & Sweet Potato`,category:`dinner`,prepMinutes:28,calories:480,servingsBase:1,sodiumMg:146,image:`/src/assets/images/meal_garlic_chicken_1798204555927.jpg`,illustrationIcon:`flame`,summary:`Grilled chicken breast with fresh rosemary, roasted sweet potatoes, green beans, and crispy garlic chips.`,ingredients:[{item:`Skinless chicken breast (no broth added)`,amount:150,unit:`g`,sodiumMg:98},{item:`Sweet potato, cubed`,amount:1,unit:`cup`,sodiumMg:36},{item:`Fresh green beans`,amount:1,unit:`cup`,sodiumMg:6},{item:`Garlic cloves, thinly sliced`,amount:2,unit:`cloves`,sodiumMg:1},{item:`Fresh rosemary and lemon zest`,amount:1,unit:`tbsp`,sodiumMg:2},{item:`Olive oil and cracked pepper`,amount:1,unit:`tbsp`,sodiumMg:3}],steps:[`Heat oven to 210°C (410°F). Toss sweet potato cubes with half the olive oil, black pepper, and roast for 22 minutes.`,`Rub chicken breast with minced rosemary, lemon zest, pepper, and remaining olive oil; sear or grill 5–6 minutes per side until cooked through.`,`Gently crisp sliced garlic in a pan for 1 minute, then toss in steamed green beans for 2 minutes.`,`Slice chicken and serve with sweet potatoes and garlicky green beans.`],tip:`Look for air-chilled chicken without 'enhanced with broth' wording, which can hide 300+ mg of sodium.`},{id:`herbed-red-lentil-stew`,title:`Herbed Red Lentil & Spinach Stew`,category:`dinner`,prepMinutes:30,calories:410,servingsBase:1,sodiumMg:118,image:`/src/assets/images/meal_lentil_stew_1798204555964.jpg`,illustrationIcon:`pot`,summary:`Velvety red lentils simmered with carrots, turmeric, baby spinach, lemon wedge, and unsalted yogurt.`,ingredients:[{item:`Split red lentils, rinsed`,amount:.5,unit:`cup`,sodiumMg:6},{item:`No-salt-added vegetable broth`,amount:1.5,unit:`cups`,sodiumMg:25},{item:`Carrot and yellow onion, diced`,amount:.75,unit:`cup`,sodiumMg:34},{item:`Baby spinach`,amount:1,unit:`cup`,sodiumMg:24},{item:`Unsalted plain yogurt`,amount:2,unit:`tbsp`,sodiumMg:15},{item:`Turmeric, cumin, black pepper`,amount:1,unit:`tsp`,sodiumMg:4},{item:`Fresh cilantro and lemon juice`,amount:2,unit:`tbsp`,sodiumMg:10}],steps:[`Sauté diced onion and carrot in olive oil over medium heat for 5 minutes until softened.`,`Stir in turmeric, cumin, and cracked pepper for 30 seconds until aromatic.`,`Add rinsed red lentils and no-salt-added broth. Simmer gently for 18–20 minutes until creamy.`,`Fold in baby spinach until wilted. Serve finished with fresh lemon juice, cilantro, and a swirl of unsalted yogurt.`],tip:`Finishing stews with fresh lemon right before eating brightens every spoonful without reaching for the salt cellar.`},{id:`garlic-herb-cod-skillet`,title:`Tomato & Basil Baked Cod`,category:`dinner`,prepMinutes:25,calories:375,servingsBase:1,sodiumMg:129,image:null,illustrationIcon:`fish`,summary:`Flaky cod baked in crushed unsalted tomatoes with sweet basil, fennel seed, garlic, and zucchini.`,ingredients:[{item:`Fresh cod fillet`,amount:150,unit:`g`,sodiumMg:92},{item:`No-salt crushed tomatoes`,amount:.75,unit:`cup`,sodiumMg:22},{item:`Zucchini, half-moons`,amount:1,unit:`cup`,sodiumMg:10},{item:`Fresh basil leaves`,amount:.25,unit:`cup`,sodiumMg:2},{item:`Garlic and crushed fennel seed`,amount:1,unit:`tsp`,sodiumMg:2},{item:`Extra-virgin olive oil`,amount:1,unit:`tbsp`,sodiumMg:1}],steps:[`Heat oven to 195°C (385°F). Simmer garlic, fennel seed, zucchini, and unsalted crushed tomatoes in an oven-safe skillet for 6 minutes.`,`Nestle the cod fillet into the sauce, brush with olive oil, and crack fresh black pepper over the top.`,`Bake uncovered for 12–14 minutes until cod flakes cleanly with a fork.`,`Scatter torn basil over the pan and serve straight from the skillet.`],tip:`Fennel seed and sweet basil give slow-simmered depth to no-salt tomato sauce.`},{id:`mushroom-thyme-polenta`,title:`Roasted Mushroom & Thyme Polenta`,category:`dinner`,prepMinutes:26,calories:405,servingsBase:1,sodiumMg:84,image:null,illustrationIcon:`pot`,summary:`Creamy unsalted cornmeal polenta topped with golden roasted mushrooms, shallots, thyme, and black pepper.`,ingredients:[{item:`Coarse yellow cornmeal (polenta)`,amount:.35,unit:`cup`,sodiumMg:4},{item:`Cremini mushrooms, sliced`,amount:1.5,unit:`cups`,sodiumMg:12},{item:`Shallot and garlic, sliced`,amount:.25,unit:`cup`,sodiumMg:5},{item:`Unsalted butter`,amount:1,unit:`tbsp`,sodiumMg:2},{item:`Grated Swiss cheese (naturally low-Na)`,amount:1.5,unit:`tbsp`,sodiumMg:56},{item:`Fresh thyme and balsamic glaze`,amount:1,unit:`tsp`,sodiumMg:5}],steps:[`Roast mushrooms and shallots on a hot sheet pan at 215°C (420°F) for 16 minutes with olive oil and thyme until deeply browned.`,`Bring 1.25 cups water to a simmer and whisk in cornmeal in a thin steady stream.`,`Stir polenta over low heat for 12–15 minutes until smooth, then finish with unsalted butter and Swiss cheese.`,`Spoon warm polenta into a bowl, pile roasted mushrooms on top, and drizzle with balsamic.`],tip:`Naturally browned mushrooms and Swiss cheese provide rich umami at a fraction of parmesan's sodium.`}],v=[{id:`all`,label:`All`},{id:`breakfast`,label:`Breakfast`},{id:`lunch`,label:`Lunch`},{id:`dinner`,label:`Dinner`}];function y(e){return e?e.charAt(0).toUpperCase()+e.slice(1):``}function b(e){return e<=120?{label:`Very low`,className:``}:e<=180?{label:`Low sodium`,className:``}:{label:`Moderate`,className:`is-moderate`}}var x={spark:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v4"/><path d="M12 17v4"/><path d="M3 12h4"/><path d="M17 12h4"/><path d="m6.5 6.5 2.5 2.5"/><path d="m15 15 2.5 2.5"/><path d="m17.5 6.5-2.5 2.5"/><path d="m9 15-2.5 2.5"/></svg>`,home:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-5.5h5V20"/></svg>`,bookmark:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/></svg>`,bookmarkFilled:`<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/></svg>`,user:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.8 3.6-6 8-6s8 2.2 8 6"/></svg>`,settings:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>`,search:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>`,close:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,back:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`,eye:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,eyeOff:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.9 17.9A10.1 10.1 0 0 1 12 19c-6.2 0-10-7-10-7a18.5 18.5 0 0 1 5.1-5.9"/><path d="M9.9 4.2A10 10 0 0 1 12 4c6.2 0 10 7 10 7a18.5 18.5 0 0 1-2.2 3.2"/><path d="m1 1 22 22"/></svg>`,logout:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg>`,sun:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.9 4.9 1.4 1.4"/><path d="m17.7 17.7 1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.3 17.7-1.4 1.4"/><path d="m19.1 4.9-1.4 1.4"/></svg>`,moon:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>`,alert:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>`,check:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7"/></svg>`,plus:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14"/><path d="M5 12h14"/></svg>`,trash:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m6 6 1 14h10l1-14"/></svg>`,chevronRight:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`,bowl:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 22h32a16 16 0 0 1-32 0Z"/><path d="M14 38h20"/><path d="M17 16c0-2 2-3 2-5"/><path d="M24 16c0-2 2-3 2-5"/><path d="M31 16c0-2 2-3 2-5"/></svg>`,citrus:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="24" cy="24" r="15"/><circle cx="24" cy="24" r="10"/><path d="M24 14v20"/><path d="M14 24h20"/><path d="m17 17 14 14"/><path d="m31 17-14 14"/></svg>`,leaf:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 37C11 20 22 10 38 10c0 16-10 27-27 27Z"/><path d="M11 37 29 19"/><path d="M19 29v-8"/><path d="M22 26h8"/></svg>`,egg:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 8c-8 0-14 11-14 20a14 14 0 0 0 28 0c0-9-6-20-14-20Z"/><circle cx="24" cy="28" r="5"/></svg>`,fish:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 24c5-8 14-11 23-8l9-6v28l-9-6c-9 3-18 0-23-8Z"/><circle cx="17" cy="22" r="1.5" fill="currentColor"/><path d="M27 18c-2 4-2 8 0 12"/></svg>`,flame:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 7c5 8 11 12 11 21a11 11 0 0 1-22 0c0-6 4-10 6-13 1 3 2 4 4 4-1-5 0-8 1-12Z"/></svg>`,pot:`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 21h28v13a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V21Z"/><path d="M6 21h36"/><path d="M19 16c0-2 1.5-3 1.5-5"/><path d="M27 16c0-2 1.5-3 1.5-5"/></svg>`};function S(e){return x[e]||``}function C(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}function w(e,t=1500,n=`mg`){let r=Math.round(Number(e)||0);return n===`pct`?`${Math.max(1,Math.round(r/(t||1500)*100))}% goal`:`${r} mg`}function T(e){let t=document.getElementById(`toast-root`);if(!t)return;let n=document.createElement(`div`);n.className=`toast`,n.setAttribute(`role`,`status`),n.textContent=e,t.appendChild(n),window.setTimeout(()=>{n.style.opacity=`0`,n.style.transition=`opacity 180ms ease`,window.setTimeout(()=>n.remove(),200)},2400)}function E(e,t=`meal-media`){return e.image?`
      <div class="${t}">
        <img
          src="${C(e.image)}"
          alt="${C(e.title)}"
          loading="lazy"
          referrerpolicy="no-referrer"
          data-fallback-icon="${C(e.illustrationIcon||`bowl`)}"
          data-fallback-title="${C(e.title)}"
        />
      </div>
    `:`
    <div class="${t}">
      <div class="meal-illustration" aria-hidden="true">
        ${S(e.illustrationIcon||`bowl`)}
        <span class="meal-illustration-label">${C(y(e.category))} Kitchen Plate</span>
      </div>
    </div>
  `}function D(e){e&&e.querySelectorAll(`img[data-fallback-icon]`).forEach(e=>{e.addEventListener(`error`,()=>{let t=e.parentElement;if(!t)return;let n=e.getAttribute(`data-fallback-icon`)||`bowl`,r=e.getAttribute(`data-fallback-title`)||`Meal photo unavailable`;t.innerHTML=`
        <div class="meal-illustration" role="img" aria-label="${C(r)}">
          ${S(n)}
          <span class="meal-illustration-label">${C(r)}</span>
        </div>
      `})})}function O(e,{isSaved:t,dailyLimitMg:n,unit:r}){let i=b(e.sodiumMg),a=w(e.sodiumMg,n,r);return`
    <article class="meal-card">
      <button
        type="button"
        class="meal-card-trigger"
        data-open-meal="${C(e.id)}"
        aria-label="View recipe for ${C(e.title)}"
      >
        ${E(e)}
        <div class="meal-body">
          <div class="meal-kicker">
            ${C(y(e.category))} <span aria-hidden="true">·</span> ${e.prepMinutes} min <span aria-hidden="true">·</span> ${e.calories} kcal
          </div>
          <h3 class="meal-title">${C(e.title)}</h3>
          <p class="meal-summary">${C(e.summary)}</p>
        </div>
      </button>
      <div class="meal-footer">
        <div class="sodium-readout ${i.className}">
          ${C(a)} <span class="sodium-note">· ${C(i.label)}</span>
        </div>
        <div class="meal-actions">
          <button
            type="button"
            class="icon-btn save-btn ${t?`is-saved`:``}"
            data-toggle-save="${C(e.id)}"
            aria-label="${t?`Remove from saved`:`Save meal`}: ${C(e.title)}"
            aria-pressed="${t?`true`:`false`}"
          >
            ${S(t?`bookmarkFilled`:`bookmark`)}
          </button>
          <button
            type="button"
            class="icon-btn"
            data-quick-log="${C(e.id)}"
            aria-label="Log ${C(e.title)} for today"
            title="Log meal today"
          >
            ${S(`plus`)}
          </button>
        </div>
      </div>
    </article>
  `}function ee(e=6){return`
    <div class="meal-grid" aria-busy="true" aria-label="Loading meals">
      ${Array.from({length:e}).map(()=>`
        <div class="skeleton-card">
          <div class="skeleton skeleton-media"></div>
          <div class="skeleton-body">
            <div class="skeleton skeleton-line short"></div>
            <div class="skeleton skeleton-line title"></div>
            <div class="skeleton skeleton-line"></div>
          </div>
        </div>
      `).join(``)}
    </div>
  `}function k({iconName:e=`search`,isError:t=!1,title:n,copy:r,actionLabel:i=``,actionAttr:a=``}){return`
    <div class="state-card" role="${t?`alert`:`status`}">
      <div class="state-icon ${t?`is-error`:``}">
        ${S(e)}
      </div>
      <h2 class="state-title">${C(n)}</h2>
      <p class="state-copy">${C(r)}</p>
      ${i?`<button type="button" class="btn btn-primary btn-sm" ${a}>${C(i)}</button>`:``}
    </div>
  `}function A({title:e,message:t,confirmLabel:n=`Confirm`,danger:r=!1,onConfirm:i}){let a=document.getElementById(`modal-root`);if(!a)return;a.innerHTML=`
    <div class="modal-backdrop" data-close-modal="true" role="dialog" aria-modal="true" aria-labelledby="confirm-sheet-title">
      <div class="modal-sheet is-compact">
        <div class="sheet-handle" aria-hidden="true"></div>
        <div class="sheet-header">
          <h2 class="sheet-title" id="confirm-sheet-title">${C(e)}</h2>
          <button type="button" class="icon-btn" data-close-modal="true" aria-label="Close dialog">
            ${S(`close`)}
          </button>
        </div>
        <div class="sheet-body">
          <p style="color: var(--text-secondary); font-size: 0.9375rem; line-height: 1.55;">
            ${C(t)}
          </p>
        </div>
        <div class="sheet-footer">
          <button type="button" class="btn btn-secondary btn-full" data-close-modal="true" style="flex:1;">Cancel</button>
          <button type="button" class="btn ${r?`btn-danger`:`btn-primary`} btn-full" data-confirm-action="true" style="flex:1;">
            ${C(n)}
          </button>
        </div>
      </div>
    </div>
  `;let o=()=>{a.innerHTML=``};a.querySelectorAll(`[data-close-modal]`).forEach(e=>{e.addEventListener(`click`,t=>{(t.target===e||e.tagName===`BUTTON`)&&o()})}),a.querySelector(`[data-confirm-action]`)?.addEventListener(`click`,()=>{o(),typeof i==`function`&&i()})}var j=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;function te({email:e,password:t}){let n={},r=String(e||``).trim().toLowerCase();return r?j.test(r)||(n.email=`Enter a valid email address.`):n.email=`Enter your email address.`,t?t.length<6&&(n.password=`Password must be at least 6 characters.`):n.password=`Enter your password.`,{valid:Object.keys(n).length===0,errors:n}}function ne({name:e,email:t,password:n,confirmPassword:r}){let i={},a=String(e||``).trim(),o=String(t||``).trim().toLowerCase();return a?a.length<2&&(i.name=`Name must be at least 2 characters.`):i.name=`Enter your full name.`,o?j.test(o)||(i.email=`Enter a valid email address.`):i.email=`Enter your email address.`,n?n.length<6&&(i.password=`Use at least 6 characters.`):i.password=`Create a password.`,r?n!==r&&(i.confirmPassword=`Passwords do not match.`):i.confirmPassword=`Confirm your password.`,{valid:Object.keys(i).length===0,errors:i}}function M({name:e,dailyLimitMg:t}){let n={},r=String(e||``).trim(),i=Number(t);return(!r||r.length<2)&&(n.name=`Enter a valid display name.`),(!Number.isFinite(i)||i<500||i>4e3)&&(n.dailyLimitMg=`Enter a target between 500 and 4000 mg.`),{valid:Object.keys(n).length===0,errors:n}}function N(e){return`
    <div class="auth-top">
      <button type="button" class="icon-btn" id="auth-back-btn" aria-label="Back to welcome">
        ${S(`back`)}
      </button>
      <div class="splash-brand">
        <div class="brand-mark">${S(`spark`)}</div>
        <span class="brand-wordmark">Lowspark</span>
      </div>
      <div style="width: 44px;" aria-hidden="true"></div>
    </div>
  `}function P(e){e.querySelectorAll(`[data-toggle-pw]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.getAttribute(`data-toggle-pw`),r=e.querySelector(`#${n}`);if(!r)return;let i=r.type===`password`;r.type=i?`text`:`password`,t.innerHTML=S(i?`eyeOff`:`eye`),t.setAttribute(`aria-label`,i?`Hide password`:`Show password`)})})}function re(e,{onSuccess:r,onGoSignup:i,onBack:a}){e.innerHTML=`
    <main class="auth-screen view-enter">
      <div class="auth-inner">
        ${N(a)}

        <header class="auth-header">
          <h1 class="auth-title">Welcome back</h1>
          <p class="auth-subtitle">Sign in to view your saved meals and daily sodium tracker.</p>
        </header>

        <section class="auth-card">
          <div id="login-alert" hidden></div>

          <form id="login-form" class="form-stack" novalidate>
            <div class="field">
              <label class="field-label" for="login-email">Email</label>
              <input
                id="login-email"
                name="email"
                type="email"
                class="field-input"
                placeholder="you@example.com"
                autocomplete="email"
                required
              />
              <span class="field-error" id="login-email-err"></span>
            </div>

            <div class="field">
              <label class="field-label" for="login-password">Password</label>
              <div class="field-input-wrap">
                <input
                  id="login-password"
                  name="password"
                  type="password"
                  class="field-input has-trailing"
                  placeholder="At least 6 characters"
                  autocomplete="current-password"
                  required
                />
                <button
                  type="button"
                  class="field-trailing-btn"
                  data-toggle-pw="login-password"
                  aria-label="Show password"
                >
                  ${S(`eye`)}
                </button>
              </div>
              <span class="field-error" id="login-password-err"></span>
            </div>

            <button type="submit" class="btn btn-primary btn-full" id="login-submit-btn">
              Sign in
            </button>
          </form>

          <div class="demo-box">
            <div class="demo-meta">
              Demo account: <strong class="mono">${C(t)}</strong> / <strong class="mono">${C(n)}</strong>
            </div>
            <button type="button" class="btn btn-secondary btn-sm btn-full" id="fill-demo-btn">
              Use demo credentials
            </button>
          </div>
        </section>

        <p class="auth-footer">
          New to Lowspark?
          <button type="button" class="text-link" id="goto-signup-btn">Create an account</button>
        </p>
      </div>
    </main>
  `,e.querySelector(`#auth-back-btn`)?.addEventListener(`click`,a),e.querySelector(`#goto-signup-btn`)?.addEventListener(`click`,i),P(e);let o=e.querySelector(`#login-form`),s=e.querySelector(`#login-alert`),c=e.querySelector(`#login-email`),l=e.querySelector(`#login-password`),u=e.querySelector(`#login-email-err`),d=e.querySelector(`#login-password-err`);function f(){s.hidden=!0,s.innerHTML=``,u.textContent=``,d.textContent=``,c.classList.remove(`is-invalid`),l.classList.remove(`is-invalid`)}e.querySelector(`#fill-demo-btn`)?.addEventListener(`click`,()=>{f(),c.value=t,l.value=n,c.focus()}),o?.addEventListener(`submit`,t=>{t.preventDefault(),f();let n={email:c.value,password:l.value},i=te(n);if(!i.valid){i.errors.email&&(u.textContent=i.errors.email,c.classList.add(`is-invalid`)),i.errors.password&&(d.textContent=i.errors.password,l.classList.add(`is-invalid`));return}let a=e.querySelector(`#login-submit-btn`);a.disabled=!0,a.textContent=`Signing in...`,window.setTimeout(()=>{let e=h(n);e.ok?r(e.user):(a.disabled=!1,a.textContent=`Sign in`,s.hidden=!1,s.className=`alert-box alert-error`,s.setAttribute(`role`,`alert`),s.style.marginBottom=`16px`,s.innerHTML=`${S(`alert`)}<span>${C(e.error)}</span>`)},260)})}function ie(e,{onSuccess:t,onGoLogin:n,onBack:r}){let i=1500;e.innerHTML=`
    <main class="auth-screen view-enter">
      <div class="auth-inner">
        ${N(r)}

        <header class="auth-header">
          <h1 class="auth-title">Create your kitchen profile</h1>
          <p class="auth-subtitle">Saved locally on your device. No backend account needed.</p>
        </header>

        <section class="auth-card">
          <div id="signup-alert" hidden></div>

          <form id="signup-form" class="form-stack" novalidate>
            <div class="field">
              <label class="field-label" for="signup-name">Full name</label>
              <input
                id="signup-name"
                name="name"
                type="text"
                class="field-input"
                placeholder="Jordan Patel"
                autocomplete="name"
                required
              />
              <span class="field-error" id="signup-name-err"></span>
            </div>

            <div class="field">
              <label class="field-label" for="signup-email">Email</label>
              <input
                id="signup-email"
                name="email"
                type="email"
                class="field-input"
                placeholder="jordan@example.com"
                autocomplete="email"
                required
              />
              <span class="field-error" id="signup-email-err"></span>
            </div>

            <div class="field">
              <label class="field-label" for="signup-password">Password</label>
              <div class="field-input-wrap">
                <input
                  id="signup-password"
                  name="password"
                  type="password"
                  class="field-input has-trailing"
                  placeholder="At least 6 characters"
                  autocomplete="new-password"
                  required
                />
                <button
                  type="button"
                  class="field-trailing-btn"
                  data-toggle-pw="signup-password"
                  aria-label="Show password"
                >
                  ${S(`eye`)}
                </button>
              </div>
              <span class="field-error" id="signup-password-err"></span>
            </div>

            <div class="field">
              <label class="field-label" for="signup-confirm">Confirm password</label>
              <input
                id="signup-confirm"
                name="confirmPassword"
                type="password"
                class="field-input"
                placeholder="Re-enter your password"
                autocomplete="new-password"
                required
              />
              <span class="field-error" id="signup-confirm-err"></span>
            </div>

            <div class="field">
              <span class="field-label">Daily sodium target</span>
              <div class="goal-presets" role="group" aria-label="Daily sodium target presets">
                <button type="button" class="preset-btn is-active" data-limit="1500">1,500 mg</button>
                <button type="button" class="preset-btn" data-limit="2000">2,000 mg</button>
                <button type="button" class="preset-btn" data-limit="2300">2,300 mg</button>
              </div>
              <span class="field-hint">You can update this target anytime in Profile.</span>
            </div>

            <button type="submit" class="btn btn-primary btn-full" id="signup-submit-btn">
              Create account
            </button>
          </form>
        </section>

        <p class="auth-footer">
          Already have a profile?
          <button type="button" class="text-link" id="goto-login-btn">Sign in</button>
        </p>
      </div>
    </main>
  `,e.querySelector(`#auth-back-btn`)?.addEventListener(`click`,r),e.querySelector(`#goto-login-btn`)?.addEventListener(`click`,n),P(e),e.querySelectorAll(`[data-limit]`).forEach(t=>{t.addEventListener(`click`,()=>{i=Number(t.getAttribute(`data-limit`)),e.querySelectorAll(`[data-limit]`).forEach(e=>e.classList.remove(`is-active`)),t.classList.add(`is-active`)})});let a=e.querySelector(`#signup-form`),o=e.querySelector(`#signup-alert`),s={name:[e.querySelector(`#signup-name`),e.querySelector(`#signup-name-err`)],email:[e.querySelector(`#signup-email`),e.querySelector(`#signup-email-err`)],password:[e.querySelector(`#signup-password`),e.querySelector(`#signup-password-err`)],confirmPassword:[e.querySelector(`#signup-confirm`),e.querySelector(`#signup-confirm-err`)]};a?.addEventListener(`submit`,n=>{n.preventDefault(),o.hidden=!0,o.innerHTML=``,Object.values(s).forEach(([e,t])=>{e.classList.remove(`is-invalid`),t.textContent=``});let r={name:s.name[0].value,email:s.email[0].value,password:s.password[0].value,confirmPassword:s.confirmPassword[0].value,dailyLimitMg:i},a=ne(r);if(!a.valid){Object.entries(a.errors).forEach(([e,t])=>{s[e]&&(s[e][0].classList.add(`is-invalid`),s[e][1].textContent=t)});return}let c=e.querySelector(`#signup-submit-btn`);c.disabled=!0,c.textContent=`Creating profile...`,window.setTimeout(()=>{let e=g(r);e.ok?t(e.user):(c.disabled=!1,c.textContent=`Create account`,o.hidden=!1,o.className=`alert-box alert-error`,o.setAttribute(`role`,`alert`),o.style.marginBottom=`16px`,o.innerHTML=`${S(`alert`)}<span>${C(e.error)}</span>`)},260)})}function ae(e,{category:t,query:n,sortBy:r}){let i=String(n||``).trim().toLowerCase(),a=[...e.filter(e=>{if(t!==`all`&&e.category!==t)return!1;if(!i)return!0;let n=e.title.toLowerCase().includes(i),r=e.summary.toLowerCase().includes(i),a=e.category.toLowerCase().includes(i),o=e.ingredients.some(e=>e.item.toLowerCase().includes(i));return n||r||a||o})];return r===`sodium`?a.sort((e,t)=>e.sodiumMg-t.sodiumMg):r===`time`?a.sort((e,t)=>e.prepMinutes-t.prepMinutes):r===`calories`&&a.sort((e,t)=>e.calories-t.calories),a}function oe(e,{user:t,meals:n,savedIds:r,todayLog:i,prefs:a,filters:o,status:s,onFilterChange:c,onOpenMeal:l,onToggleSave:u,onQuickLog:d,onRetry:f,onNavigateSaved:p}){let m=(t?.name||`Chef`).split(` `)[0],h=t?.dailyLimitMg||1500,g=i.reduce((e,t)=>e+(t.sodiumMg||0),0),_=Math.min(1,g/h),y=Math.round(g/h*100),b=Math.max(0,h-g),x=``,w=`${b} mg remaining today`;g>h?(x=`is-over`,w=`${g-h} mg above daily goal`):y>=80&&(x=`is-warn`,w=`${b} mg left — approaching goal`),e.innerHTML=`
    <div class="view-enter" style="display:flex;flex-direction:column;gap:20px;">
      <header class="greeting-block">
        <h1 class="greeting-title">${function(){let e=new Date().getHours();return e<12?`Good morning`:e<18?`Good afternoon`:`Good evening`}()}, ${C(m)}</h1>
        <p class="greeting-sub">Low-salt recipes built around citrus, herbs, and fresh texture.</p>
      </header>

      <section class="allowance-card" aria-label="Daily sodium allowance">
        <div class="allowance-top">
          <span class="allowance-label">Today's sodium intake</span>
          <div class="allowance-value">
            ${g} mg <span>/ ${h} mg (${y}%)</span>
          </div>
        </div>
        <div class="progress-track" role="progressbar" aria-valuenow="${y}" aria-valuemin="0" aria-valuemax="100" aria-label="Daily sodium progress">
          <div class="progress-fill ${x}" style="transform: scaleX(${_.toFixed(3)});"></div>
        </div>
        <div class="allowance-meta">
          <span class="${x===`is-over`?`allowance-status-over`:x===`is-warn`?`allowance-status-warn`:``}">
            ${C(w)}
          </span>
          <button type="button" class="filter-toggle-btn" id="home-view-log-btn">
            ${i.length} meal${i.length===1?``:`s`} logged
          </button>
        </div>
      </section>

      <section class="controls-stack" aria-label="Search and filter meals">
        <div class="search-row">
          <div class="field-input-wrap">
            <span class="field-leading-icon">${S(`search`)}</span>
            <input
              id="meal-search-input"
              type="search"
              class="field-input has-leading ${o.query?`has-trailing`:``}"
              placeholder="Search meals or ingredients"
              value="${C(o.query)}"
              aria-label="Search low-salt meals or ingredients"
            />
            ${o.query?`<button type="button" class="field-trailing-btn" id="clear-search-btn" aria-label="Clear search">${S(`close`)}</button>`:``}
          </div>
          <select id="meal-sort-select" class="sort-select" aria-label="Sort meals">
            <option value="sodium" ${o.sortBy===`sodium`?`selected`:``}>Lowest sodium</option>
            <option value="time" ${o.sortBy===`time`?`selected`:``}>Quickest</option>
            <option value="calories" ${o.sortBy===`calories`?`selected`:``}>Lowest kcal</option>
          </select>
        </div>

        <div class="segmented" role="tablist" aria-label="Meal category">
          ${v.map(e=>`
            <button
              type="button"
              role="tab"
              aria-selected="${o.category===e.id?`true`:`false`}"
              class="segmented-btn ${o.category===e.id?`is-active`:``}"
              data-category="${C(e.id)}"
            >
              ${C(e.label)}
            </button>
          `).join(``)}
        </div>
      </section>

      <div id="home-results-region"></div>
    </div>
  `,e.querySelector(`#home-view-log-btn`)?.addEventListener(`click`,p);let T=e.querySelector(`#meal-search-input`),E=e.querySelector(`#clear-search-btn`),D=e.querySelector(`#meal-sort-select`);T?.addEventListener(`input`,e=>{c({query:e.target.value})}),E?.addEventListener(`click`,()=>{c({query:``}),e.querySelector(`#meal-search-input`)?.focus()}),D?.addEventListener(`change`,e=>{c({sortBy:e.target.value})}),e.querySelectorAll(`[data-category]`).forEach(e=>{e.addEventListener(`click`,()=>{c({category:e.getAttribute(`data-category`)})})}),F(e,{meals:n,savedIds:r,prefs:a,dailyLimitMg:h,filters:o,status:s,onOpenMeal:l,onToggleSave:u,onQuickLog:d,onRetry:f,onClearAllFilters:()=>c({query:``,category:`all`})})}function F(e,{meals:t,savedIds:n,prefs:r,dailyLimitMg:i,filters:a,status:o,onOpenMeal:s,onToggleSave:c,onQuickLog:l,onRetry:u,onClearAllFilters:d}){let f=e.querySelector(`#home-results-region`);if(!f)return;if(o===`loading`){f.innerHTML=ee(6);return}if(o===`error`){f.innerHTML=k({iconName:`alert`,isError:!0,title:`Unable to load meal suggestions`,copy:`Something interrupted the local recipe catalog. Check your connection or try loading again.`,actionLabel:`Retry loading`,actionAttr:`id="retry-meals-btn"`}),f.querySelector(`#retry-meals-btn`)?.addEventListener(`click`,u);return}let p=ae(t,a);if(p.length===0){f.innerHTML=k({iconName:`search`,title:`No matching low-salt meals`,copy:`We couldn't find recipes matching "${a.query||a.category}". Try another ingredient like salmon, oats, or lentils.`,actionLabel:`Reset filters`,actionAttr:`id="reset-filters-btn"`}),f.querySelector(`#reset-filters-btn`)?.addEventListener(`click`,d);return}let m=new Set(n);f.innerHTML=`
    <div class="results-bar" style="margin-bottom:12px;">
      <span>Showing <strong class="tabular">${p.length}</strong> ${p.length===1?`recipe`:`recipes`}</span>
      <span>Estimates per serving</span>
    </div>
    <div class="meal-grid">
      ${p.map(e=>O(e,{isSaved:m.has(e.id),dailyLimitMg:i,unit:r.unit})).join(``)}
    </div>
  `,D(f),f.querySelectorAll(`[data-open-meal]`).forEach(e=>{e.addEventListener(`click`,()=>s(e.getAttribute(`data-open-meal`)))}),f.querySelectorAll(`[data-toggle-save]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),c(e.getAttribute(`data-toggle-save`))})}),f.querySelectorAll(`[data-quick-log]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),l(e.getAttribute(`data-quick-log`))})})}function se(e,{isSaved:t,dailyLimitMg:n,unit:r,onToggleSave:i,onLogMeal:a}){let o=document.getElementById(`modal-root`);if(!o||!e)return;let s=1,c=t,l=new Set;function u(){let t=Math.round(e.sodiumMg*s),d=Math.round(e.calories*s),f=Math.round(t/(n||1500)*100),p=b(e.sodiumMg);o.innerHTML=`
      <div class="modal-backdrop" data-close-modal="true" role="dialog" aria-modal="true" aria-labelledby="meal-sheet-title">
        <div class="modal-sheet">
          <div class="sheet-handle" aria-hidden="true"></div>
          <div class="sheet-header">
            <h2 class="sheet-title" id="meal-sheet-title">${C(y(e.category))} recipe</h2>
            <div style="display:flex;align-items:center;gap:2px;">
              <button
                type="button"
                class="icon-btn save-btn ${c?`is-saved`:``}"
                id="detail-save-btn"
                aria-label="${c?`Remove from saved`:`Save meal`}"
                aria-pressed="${c?`true`:`false`}"
              >
                ${S(c?`bookmarkFilled`:`bookmark`)}
              </button>
              <button type="button" class="icon-btn" data-close-modal="true" aria-label="Close recipe">
                ${S(`close`)}
              </button>
            </div>
          </div>

          <div class="sheet-body">
            ${E(e,`detail-media`)}

            <div class="detail-meta-row">
              ${C(y(e.category))} <span aria-hidden="true">·</span> ${e.prepMinutes} min <span aria-hidden="true">·</span> ${C(p.label)}
            </div>
            <h3 class="detail-title">${C(e.title)}</h3>
            <p class="detail-desc">${C(e.summary)}</p>

            <div class="detail-metrics">
              <div class="metric-item">
                <span class="metric-label">Sodium</span>
                <span class="metric-value">${C(w(t,n,r))}</span>
              </div>
              <div class="metric-item">
                <span class="metric-label">Daily goal</span>
                <span class="metric-value">${f}%</span>
              </div>
              <div class="metric-item">
                <span class="metric-label">Energy</span>
                <span class="metric-value">${d} kcal</span>
              </div>
            </div>

            <section class="detail-section" aria-label="Ingredients">
              <div class="detail-section-head">
                <h4 class="detail-section-title">Ingredients</h4>
                <div class="scaler-group" role="group" aria-label="Servings">
                  ${[1,2,4].map(e=>`
                    <button
                      type="button"
                      class="scaler-btn ${s===e?`is-active`:``}"
                      data-scale="${e}"
                    >
                      ${e}x
                    </button>
                  `).join(``)}
                </div>
              </div>
              <ul class="ingredient-list">
                ${e.ingredients.map((e,t)=>`
                  <li class="ingredient-row">
                    <label class="ingredient-check">
                      <input
                        type="checkbox"
                        data-ing-idx="${t}"
                        ${l.has(t)?`checked`:``}
                      />
                      <span>
                        <strong>${C(function(e,t){let n=e*t;return Number.isInteger(n)?String(n):n.toFixed(n<1?2:1).replace(/\.0$/,``)}(e.amount,s))} ${C(e.unit)}</strong>
                        ${C(e.item)}
                      </span>
                    </label>
                    <span class="ingredient-sodium">${Math.round(e.sodiumMg*s)} mg</span>
                  </li>
                `).join(``)}
              </ul>
            </section>

            <section class="detail-section" aria-label="Preparation instructions">
              <div class="detail-section-head">
                <h4 class="detail-section-title">Preparation</h4>
              </div>
              <ol class="step-list">
                ${e.steps.map((e,t)=>`
                  <li class="step-row">
                    <span class="step-num" aria-hidden="true">${t+1}</span>
                    <p class="step-text">${C(e)}</p>
                  </li>
                `).join(``)}
              </ol>
            </section>

            <aside class="tip-box" aria-label="Low-salt kitchen note">
              <strong>Low-salt tip:</strong> ${C(e.tip)}
            </aside>
          </div>

          <div class="sheet-footer">
            <button type="button" class="btn btn-primary btn-full" id="detail-log-btn">
              Log ${s} serving${s>1?`s`:``} (${t} mg)
            </button>
          </div>
        </div>
      </div>
    `,D(o),o.querySelectorAll(`[data-close-modal]`).forEach(e=>{e.addEventListener(`click`,t=>{(t.target===e||e.tagName===`BUTTON`)&&(o.innerHTML=``)})}),o.querySelector(`#detail-save-btn`)?.addEventListener(`click`,()=>{c=i(e.id),u()}),o.querySelectorAll(`[data-scale]`).forEach(e=>{e.addEventListener(`click`,()=>{s=Number(e.getAttribute(`data-scale`)),u()})}),o.querySelectorAll(`[data-ing-idx]`).forEach(e=>{e.addEventListener(`change`,e=>{let t=Number(e.target.getAttribute(`data-ing-idx`));e.target.checked?l.add(t):l.delete(t)})}),o.querySelector(`#detail-log-btn`)?.addEventListener(`click`,()=>{a(e.id,s),o.innerHTML=``})}u()}function ce(e,{user:t,savedCount:n,todayLog:r,onUpdateProfile:i,onLogout:a}){let o=(t?.name||`L`).trim().charAt(0).toUpperCase(),s=r.reduce((e,t)=>e+(t.sodiumMg||0),0),c=t?.dailyLimitMg||1500;e.innerHTML=`
    <div class="view-enter" style="display:flex;flex-direction:column;gap:20px;max-width:640px;">
      <section class="profile-hero" aria-label="Account summary">
        <div class="avatar-circle" aria-hidden="true">${C(o)}</div>
        <div class="profile-identity">
          <h2 class="profile-name">${C(t?.name||`Guest`)}</h2>
          <span class="profile-email">${C(t?.email||``)}</span>
        </div>
      </section>

      <section class="stats-pair" aria-label="Kitchen summary">
        <div class="stat-card">
          <span class="stat-label">Logged today</span>
          <span class="stat-value">${s} mg</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Saved recipes</span>
          <span class="stat-value">${n}</span>
        </div>
      </section>

      <section class="panel panel-pad" aria-label="Edit profile and sodium target">
        <h3 class="section-heading">Daily sodium preferences</h3>
        <form id="profile-form" class="form-stack" novalidate>
          <div class="field">
            <label class="field-label" for="profile-name-input">Display name</label>
            <input
              id="profile-name-input"
              type="text"
              class="field-input"
              value="${C(t?.name||``)}"
              required
            />
            <span class="field-error" id="profile-name-err"></span>
          </div>

          <div class="field">
            <label class="field-label" for="profile-limit-input">Daily sodium target (mg)</label>
            <div class="goal-presets" role="group" aria-label="Target presets" style="margin-bottom:6px;">
              ${[1500,2e3,2300].map(e=>`
                <button
                  type="button"
                  class="preset-btn ${c===e?`is-active`:``}"
                  data-target-preset="${e}"
                >
                  ${e.toLocaleString()} mg
                </button>
              `).join(``)}
            </div>
            <input
              id="profile-limit-input"
              type="number"
              inputmode="numeric"
              min="500"
              max="4000"
              step="50"
              class="field-input tabular"
              value="${C(c)}"
              required
            />
            <span class="field-error" id="profile-limit-err"></span>
          </div>

          <div class="field">
            <label class="field-label" for="profile-note-input">Flavor note</label>
            <input
              id="profile-note-input"
              type="text"
              class="field-input"
              placeholder="e.g. Lemon, garlic, and smoked paprika"
              value="${C(t?.preference||``)}"
            />
          </div>

          <button type="submit" class="btn btn-primary btn-full">Save changes</button>
        </form>
      </section>

      <section class="panel" aria-label="Session">
        <button type="button" class="row-item" id="profile-logout-btn">
          <div class="row-item-text">
            <span class="row-item-title" style="color:var(--status-danger);">Log out</span>
            <span class="row-item-desc">Sign out of this device session. Your saved meals stay stored locally.</span>
          </div>
          <span class="row-item-end" style="color:var(--status-danger);">${S(`logout`)}</span>
        </button>
      </section>
    </div>
  `;let l=e.querySelector(`#profile-name-input`),u=e.querySelector(`#profile-limit-input`),d=e.querySelector(`#profile-note-input`),f=e.querySelector(`#profile-name-err`),p=e.querySelector(`#profile-limit-err`);e.querySelectorAll(`[data-target-preset]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=Number(t.getAttribute(`data-target-preset`));u.value=String(n),e.querySelectorAll(`[data-target-preset]`).forEach(e=>e.classList.toggle(`is-active`,Number(e.getAttribute(`data-target-preset`))===n))})}),u?.addEventListener(`input`,()=>{let t=Number(u.value);e.querySelectorAll(`[data-target-preset]`).forEach(e=>e.classList.toggle(`is-active`,Number(e.getAttribute(`data-target-preset`))===t))}),e.querySelector(`#profile-form`)?.addEventListener(`submit`,e=>{e.preventDefault(),f.textContent=``,p.textContent=``,l.classList.remove(`is-invalid`),u.classList.remove(`is-invalid`);let t=M({name:l.value,dailyLimitMg:u.value});t.valid?(i({name:l.value,dailyLimitMg:Number(u.value),preference:d.value}),T(`Profile updated`)):(t.errors.name&&(f.textContent=t.errors.name,l.classList.add(`is-invalid`)),t.errors.dailyLimitMg&&(p.textContent=t.errors.dailyLimitMg,u.classList.add(`is-invalid`)))}),e.querySelector(`#profile-logout-btn`)?.addEventListener(`click`,a)}function le(e,{user:t,meals:n,savedIds:r,todayLog:i,prefs:a,onOpenMeal:o,onToggleSave:s,onQuickLog:c,onRemoveLog:l,onBrowseMeals:u}){let d=t?.dailyLimitMg||1500,f=new Set(r),p=n.filter(e=>f.has(e.id));e.innerHTML=`
    <div class="view-enter" style="display:flex;flex-direction:column;gap:24px;">
      <section aria-label="Today's logged meals">
        <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:10px;gap:12px;">
          <h2 class="section-heading" style="margin:0;">Today's log</h2>
          <span class="mono" style="font-size:0.875rem;color:var(--text-secondary);">
            ${i.reduce((e,t)=>e+(t.sodiumMg||0),0)} / ${d} mg
          </span>
        </div>

        ${i.length===0?k({iconName:`bowl`,title:`Nothing logged yet today`,copy:`Tap the plus button on any recipe to add it to your daily sodium total.`,actionLabel:`Browse meals`,actionAttr:`id="saved-browse-log-btn"`}):`
            <div class="panel">
              <div class="logged-list">
                ${i.map(e=>`
                  <div class="logged-row">
                    <div class="logged-info">
                      <span class="logged-title">${C(e.title)}</span>
                      <span class="logged-sub">
                        ${C(y(e.category))} · ${e.servings} serving${e.servings>1?`s`:``} · ${C(w(e.sodiumMg,d,a.unit))}
                      </span>
                    </div>
                    <button
                      type="button"
                      class="icon-btn"
                      data-remove-log="${C(e.entryId)}"
                      aria-label="Remove ${C(e.title)} from today's log"
                    >
                      ${S(`trash`)}
                    </button>
                  </div>
                `).join(``)}
              </div>
            </div>
          `}
      </section>

      <section aria-label="Saved meals">
        <h2 class="section-heading">Saved recipes (${p.length})</h2>
        ${p.length===0?k({iconName:`bookmark`,title:`No saved recipes`,copy:`Bookmark your favorite breakfast, lunch, and dinner dishes so they are always one tap away.`,actionLabel:`Explore catalog`,actionAttr:`id="saved-browse-btn"`}):`
            <div class="meal-grid">
              ${p.map(e=>O(e,{isSaved:!0,dailyLimitMg:d,unit:a.unit})).join(``)}
            </div>
          `}
      </section>
    </div>
  `,D(e),e.querySelector(`#saved-browse-log-btn`)?.addEventListener(`click`,u),e.querySelector(`#saved-browse-btn`)?.addEventListener(`click`,u),e.querySelectorAll(`[data-remove-log]`).forEach(e=>{e.addEventListener(`click`,()=>l(e.getAttribute(`data-remove-log`)))}),e.querySelectorAll(`[data-open-meal]`).forEach(e=>{e.addEventListener(`click`,()=>o(e.getAttribute(`data-open-meal`)))}),e.querySelectorAll(`[data-toggle-save]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),s(e.getAttribute(`data-toggle-save`))})}),e.querySelectorAll(`[data-quick-log]`).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),c(e.getAttribute(`data-quick-log`))})})}function ue(e,{prefs:t,onToggleTheme:n,onChangeUnit:r,onToggleSimulateError:i,onResetLog:a,onResetAllData:o,onLogout:s}){e.innerHTML=`
    <div class="view-enter" style="display:flex;flex-direction:column;gap:22px;max-width:640px;">
      <section aria-label="Appearance and display">
        <h2 class="section-heading">Display</h2>
        <div class="panel">
          <div class="row-item">
            <div class="row-item-text">
              <span class="row-item-title">Dark appearance</span>
              <span class="row-item-desc">Switch between light botanical and low-glare dark surfaces.</span>
            </div>
            <button
              type="button"
              class="switch"
              role="switch"
              aria-checked="${t.theme===`dark`?`true`:`false`}"
              aria-label="Toggle dark appearance"
              id="setting-theme-switch"
            ></button>
          </div>

          <div class="row-item">
            <div class="row-item-text">
              <span class="row-item-title">Sodium readout format</span>
              <span class="row-item-desc">Show estimated sodium in milligrams or percentage of your daily goal.</span>
            </div>
            <select id="setting-unit-select" class="sort-select" style="min-height:40px;" aria-label="Sodium readout format">
              <option value="mg" ${t.unit===`mg`?`selected`:``}>mg</option>
              <option value="pct" ${t.unit===`pct`?`selected`:``}>% goal</option>
            </select>
          </div>
        </div>
      </section>

      <section aria-label="Local data and testing">
        <h2 class="section-heading">Data &amp; testing</h2>
        <div class="panel">
          <div class="row-item">
            <div class="row-item-text">
              <span class="row-item-title">Simulate recipe load error</span>
              <span class="row-item-desc">Turn on to preview the recoverable error state on the Home feed.</span>
            </div>
            <button
              type="button"
              class="switch"
              role="switch"
              aria-checked="${t.simulateError?`true`:`false`}"
              aria-label="Simulate recipe load error"
              id="setting-error-switch"
            ></button>
          </div>

          <button type="button" class="row-item" id="setting-reset-log-btn">
            <div class="row-item-text">
              <span class="row-item-title">Clear today's meal log</span>
              <span class="row-item-desc">Reset today's sodium tally to 0 mg without touching saved recipes.</span>
            </div>
            <span class="row-item-end">${S(`chevronRight`)}</span>
          </button>

          <button type="button" class="row-item" id="setting-reset-data-btn">
            <div class="row-item-text">
              <span class="row-item-title" style="color:var(--status-warn);">Restore demo data</span>
              <span class="row-item-desc">Reset all LocalStorage records and sign out to the welcome screen.</span>
            </div>
            <span class="row-item-end">${S(`chevronRight`)}</span>
          </button>
        </div>
      </section>

      <section aria-label="Application information">
        <h2 class="section-heading">About Lowspark</h2>
        <div class="panel">
          <div class="row-item">
            <div class="row-item-text">
              <span class="row-item-title">Android package ID</span>
              <span class="row-item-desc mono">com.lowspark.meals</span>
            </div>
          </div>
          <div class="row-item">
            <div class="row-item-text">
              <span class="row-item-title">Version</span>
              <span class="row-item-desc mono">1.0.0</span>
            </div>
          </div>
          <div class="row-item">
            <div class="row-item-text">
              <span class="row-item-title">Storage</span>
              <span class="row-item-desc">LocalStorage only · No backend server</span>
            </div>
          </div>
        </div>
      </section>

      <section class="panel" aria-label="Account session">
        <button type="button" class="row-item" id="setting-logout-btn">
          <div class="row-item-text">
            <span class="row-item-title" style="color:var(--status-danger);">Log out</span>
            <span class="row-item-desc">Return to the sign-in screen.</span>
          </div>
          <span class="row-item-end" style="color:var(--status-danger);">${S(`logout`)}</span>
        </button>
      </section>
    </div>
  `,e.querySelector(`#setting-theme-switch`)?.addEventListener(`click`,n),e.querySelector(`#setting-unit-select`)?.addEventListener(`change`,e=>{r(e.target.value)}),e.querySelector(`#setting-error-switch`)?.addEventListener(`click`,i),e.querySelector(`#setting-reset-log-btn`)?.addEventListener(`click`,a),e.querySelector(`#setting-reset-data-btn`)?.addEventListener(`click`,o),e.querySelector(`#setting-logout-btn`)?.addEventListener(`click`,s)}function de(e,{onStart:t,onLogin:n}){e.innerHTML=`
    <main class="splash-screen view-enter">
      <header class="splash-brand">
        <div class="brand-mark">${S(`spark`)}</div>
        <span class="brand-wordmark">Lowspark</span>
      </header>

      <section class="splash-content" aria-label="Welcome to Lowspark">
        <div class="splash-media">
          <img
            src="/src/assets/images/meal_lemon_salmon_1798204556248.jpg"
            alt="Herb-baked wild salmon with charred lemon, broccolini, and quinoa"
            referrerpolicy="no-referrer"
            data-fallback-icon="fish"
            data-fallback-title="Lowspark Fresh Meals"
          />
        </div>
        <div class="splash-copy">
          <h1 class="splash-title">Full flavor, gently salted.</h1>
          <p class="splash-subtitle">
            Everyday breakfast, lunch, and dinner recipes crafted with herbs, citrus, and clear sodium estimates for your daily table.
          </p>
          <div class="splash-actions">
            <button type="button" class="btn btn-primary btn-full" id="splash-start-btn">
              Get started
            </button>
            <button type="button" class="btn btn-secondary btn-full" id="splash-login-btn">
              I already have an account
            </button>
          </div>
        </div>
      </section>

      <footer style="font-size: 0.8125rem; color: var(--text-tertiary);">
        Offline-ready recipe guide · Stored locally on your device
      </footer>
    </main>
  `,D(e),e.querySelector(`#splash-start-btn`)?.addEventListener(`click`,t),e.querySelector(`#splash-login-btn`)?.addEventListener(`click`,n)}var I=[{id:`home`,label:`Meals`,iconName:`home`},{id:`saved`,label:`Saved`,iconName:`bookmark`},{id:`profile`,label:`Profile`,iconName:`user`},{id:`settings`,label:`Settings`,iconName:`settings`}],et={home:`Lowspark`,saved:`Saved & Log`,profile:`Profile`,settings:`Settings`},L={screen:`splash`,user:null,prefs:d(),filters:{category:`all`,query:``,sortBy:`sodium`},catalogStatus:`ready`,savedIds:[],todayLog:[]},R=document.getElementById(`app`),z=null;function B(e){let t=e===`dark`?`dark`:`light`;document.documentElement.setAttribute(`data-theme`,t);let n=document.getElementById(`meta-theme-color`);n&&n.setAttribute(`content`,t===`dark`?`#0F1513`:`#F7F9F8`)}function V(){L.user?(L.savedIds=p(L.user.id),L.todayLog=m(L.user.id)):(L.savedIds=[],L.todayLog=[])}function H(){z&&window.clearTimeout(z),L.catalogStatus=`loading`,L.screen===`home`&&Q(),z=window.setTimeout(()=>{L.catalogStatus=L.prefs.simulateError?`error`:`ready`,L.screen===`home`&&F(R,{meals:_,savedIds:L.savedIds,prefs:L.prefs,dailyLimitMg:L.user?.dailyLimitMg||1500,filters:L.filters,status:L.catalogStatus,onOpenMeal:J,onToggleSave:G,onQuickLog:q,onRetry:U,onClearAllFilters:()=>Y({query:``,category:`all`})})},280)}function U(){L.prefs.simulateError&&(L.prefs=f({simulateError:!1}),T(`Recipe catalog restored`)),H()}function W(){let e=L.prefs.theme===`dark`?`light`:`dark`;if(L.prefs=f({theme:e}),B(e),L.screen===`settings`)Q();else if([`home`,`saved`,`profile`].includes(L.screen)){let t=R.querySelector(`#topbar-theme-btn`);t&&(t.innerHTML=S(e===`dark`?`sun`:`moon`),t.setAttribute(`aria-label`,e===`dark`?`Switch to light mode`:`Switch to dark mode`))}}function G(t){if(!L.user)return!1;L.savedIds=function(t,n){if(!t)return[];let r=new Set(p(t));r.has(n)?r.delete(n):r.add(n);let i=Array.from(r);return o(`${e.savedPrefix}${t}`,i),i}(L.user.id,t);let n=L.savedIds.includes(t);return T(n?`Saved to recipes`:`Removed from saved`),L.screen===`home`?F(R,{meals:_,savedIds:L.savedIds,prefs:L.prefs,dailyLimitMg:L.user.dailyLimitMg||1500,filters:L.filters,status:L.catalogStatus,onOpenMeal:J,onToggleSave:G,onQuickLog:q,onRetry:U,onClearAllFilters:()=>Y({query:``,category:`all`})}):L.screen===`saved`&&Q(),n}function K(t,n=1){if(!L.user)return;let i=_.find(e=>e.id===t);i&&(L.todayLog=function(t,n,i){if(!t)return[];let a=m(t),s=[{entryId:`log_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,mealId:n.id,title:n.title,category:n.category,servings:i,sodiumMg:Math.round(n.sodiumMg*i),loggedAt:new Date().toISOString()},...a];return o(`${e.logsPrefix}${t}`,{date:r(),entries:s}),s}(L.user.id,i,n),T(`Logged ${i.title} (${Math.round(i.sodiumMg*n)} mg)`),L.screen===`home`||L.screen===`saved`)&&Q()}function q(e){K(e,1)}function J(e){let t=_.find(t=>t.id===e);t&&se(t,{isSaved:L.savedIds.includes(t.id),dailyLimitMg:L.user?.dailyLimitMg||1500,unit:L.prefs.unit,onToggleSave:G,onLogMeal:K})}function Y(e){let t=L.filters.category,n=L.filters.sortBy,r=!!L.filters.query;L.filters={...L.filters,...e};let i=!!L.filters.query;if(t!==L.filters.category||n!==L.filters.sortBy||r!==i){let e=document.activeElement?.id===`meal-search-input`,t=e?document.activeElement.selectionStart:null;if(Q(),e){let e=R.querySelector(`#meal-search-input`);e&&(e.focus(),t!==null&&e.setSelectionRange(t,t))}}else F(R,{meals:_,savedIds:L.savedIds,prefs:L.prefs,dailyLimitMg:L.user?.dailyLimitMg||1500,filters:L.filters,status:L.catalogStatus,onOpenMeal:J,onToggleSave:G,onQuickLog:q,onRetry:U,onClearAllFilters:()=>Y({query:``,category:`all`})})}function X(){A({title:`Log out of Lowspark?`,message:`You'll return to the sign-in screen. Your saved recipes and today's meal log stay safely stored on this device.`,confirmLabel:`Log out`,danger:!0,onConfirm:()=>{window.localStorage.removeItem(e.session),L.user=null,V(),L.screen=`login`,$(),T(`Logged out`)}})}function Z(e){L.screen!==e&&(L.screen=e,$(),e===`home`&&L.catalogStatus===`ready`&&L.prefs.simulateError&&H())}function Q(){let t=R.querySelector(`#page-content`);t&&(L.screen===`home`?oe(t,{user:L.user,meals:_,savedIds:L.savedIds,todayLog:L.todayLog,prefs:L.prefs,filters:L.filters,status:L.catalogStatus,onFilterChange:Y,onOpenMeal:J,onToggleSave:G,onQuickLog:q,onRetry:U,onNavigateSaved:()=>Z(`saved`)}):L.screen===`saved`?le(t,{user:L.user,meals:_,savedIds:L.savedIds,todayLog:L.todayLog,prefs:L.prefs,onOpenMeal:J,onToggleSave:G,onQuickLog:q,onRemoveLog:t=>{L.todayLog=function(t,n){if(!t)return[];let i=m(t).filter(e=>e.entryId!==n);return o(`${e.logsPrefix}${t}`,{date:r(),entries:i}),i}(L.user.id,t),T(`Removed from today's log`),Q()},onBrowseMeals:()=>Z(`home`)}):L.screen===`profile`?ce(t,{user:L.user,savedCount:L.savedIds.length,todayLog:L.todayLog,onUpdateProfile:e=>{let t=function(e,t){let n=c(),r=n.findIndex(t=>t.id===e);if(r===-1)return null;let i={...n[r],name:t.name===void 0?n[r].name:String(t.name).trim(),dailyLimitMg:t.dailyLimitMg===void 0?n[r].dailyLimitMg:Number(t.dailyLimitMg),preference:t.preference===void 0?n[r].preference:String(t.preference).trim()};return n[r]=i,l(n),i}(L.user.id,e);t&&(L.user=t,Q())},onLogout:X}):L.screen===`settings`&&ue(t,{prefs:L.prefs,onToggleTheme:W,onChangeUnit:e=>{L.prefs=f({unit:e}),T(e===`pct`?`Showing % of daily goal`:`Showing milligrams (mg)`),Q()},onToggleSimulateError:()=>{let e=!L.prefs.simulateError;L.prefs=f({simulateError:e}),L.catalogStatus=e?`error`:`ready`,T(e?`Error state enabled on Home`:`Normal catalog restored`),Q()},onResetLog:()=>{A({title:`Clear today's meal log?`,message:`This resets today's sodium intake tally back to 0 mg.`,confirmLabel:`Clear log`,danger:!0,onConfirm:()=>{var t;L.todayLog=((t=L.user.id)&&o(`${e.logsPrefix}${t}`,{date:r(),entries:[]}),[]),T(`Today's log cleared`)}})},onResetAllData:()=>{A({title:`Restore demo data?`,message:`This removes custom accounts, saved recipes, and logs stored in LocalStorage, then resets Lowspark to its initial demo state.`,confirmLabel:`Restore demo`,danger:!0,onConfirm:()=>{Object.keys(window.localStorage).filter(e=>e.startsWith(`lowspark_`)).forEach(e=>window.localStorage.removeItem(e)),s(),L.user=null,L.prefs=d(),B(L.prefs.theme),L.filters={category:`all`,query:``,sortBy:`sodium`},L.catalogStatus=`ready`,L.screen=`splash`,$(),T(`Demo data restored`)}})},onLogout:X}))}function $(){R&&(document.getElementById(`modal-root`).innerHTML=``,L.screen===`splash`?de(R,{onStart:()=>{L.screen=`signup`,$()},onLogin:()=>{L.screen=`login`,$()}}):L.screen===`login`?re(R,{onSuccess:e=>{L.user=e,V(),L.screen=`home`,$(),H()},onGoSignup:()=>{L.screen=`signup`,$()},onBack:()=>{L.screen=`splash`,$()}}):L.screen===`signup`?ie(R,{onSuccess:e=>{L.user=e,V(),L.screen=`home`,$(),H(),T(`Welcome to Lowspark`)},onGoLogin:()=>{L.screen=`login`,$()},onBack:()=>{L.screen=`splash`,$()}}):L.user?(function(){let e=L.prefs.theme===`dark`;R.innerHTML=`
    <div class="app-shell">
      <aside class="side-nav" aria-label="Primary navigation">
        <div class="splash-brand" style="padding: 0 6px;">
          <div class="brand-mark">${S(`spark`)}</div>
          <span class="brand-wordmark">Lowspark</span>
        </div>

        <nav class="side-nav-links">
          ${I.map(e=>`
            <button
              type="button"
              class="side-nav-btn ${L.screen===e.id?`is-active`:``}"
              data-nav="${e.id}"
              aria-current="${L.screen===e.id?`page`:`false`}"
            >
              ${S(e.iconName)}
              <span>${C(e.label)}</span>
            </button>
          `).join(``)}
        </nav>

        <div class="side-nav-footer">
          <button type="button" class="side-nav-btn" id="sidebar-logout-btn" style="width:100%;">
            ${S(`logout`)}
            <span>Log out</span>
          </button>
        </div>
      </aside>

      <div class="main-column">
        <header class="topbar">
          <h1 class="topbar-title">${C(et[L.screen]||`Lowspark`)}</h1>
          <div class="topbar-actions">
            <button
              type="button"
              class="icon-btn"
              id="topbar-theme-btn"
              aria-label="${e?`Switch to light mode`:`Switch to dark mode`}"
            >
              ${S(e?`sun`:`moon`)}
            </button>
          </div>
        </header>

        <main class="page-content" id="page-content"></main>
      </div>

      <nav class="bottom-nav" aria-label="Primary navigation">
        ${I.map(e=>`
          <button
            type="button"
            class="nav-tab ${L.screen===e.id?`is-active`:``}"
            data-nav="${e.id}"
            aria-current="${L.screen===e.id?`page`:`false`}"
          >
            ${S(e.iconName)}
            <span>${C(e.label)}</span>
          </button>
        `).join(``)}
      </nav>
    </div>
  `,R.querySelectorAll(`[data-nav]`).forEach(e=>{e.addEventListener(`click`,()=>Z(e.getAttribute(`data-nav`)))}),R.querySelector(`#topbar-theme-btn`)?.addEventListener(`click`,W),R.querySelector(`#sidebar-logout-btn`)?.addEventListener(`click`,X)}(),Q(),window.scrollTo({top:0})):(L.screen=`login`,$()))}{s(),L.prefs=d(),B(L.prefs.theme);let t=function(){let t=a(e.session,null);return!t||!t.userId?null:c().find(e=>e.id===t.userId)||null}();t?(L.user=t,V(),L.screen=`home`,$(),H()):(L.screen=`splash`,$()),window.addEventListener(`keydown`,e=>{if(e.key===`Escape`){let e=document.getElementById(`modal-root`);e&&e.innerHTML.trim()!==``&&(e.innerHTML=``)}})}