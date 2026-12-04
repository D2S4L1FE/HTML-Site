(() => {
    const background = document.createElement('div');
    background.className = 'seasonal-background';
    background.setAttribute('aria-hidden', 'true');
    const christmasObjects = document.createElement('div');
    christmasObjects.className = 'christmas-objects';
    [
        ['christmas-sleigh', '🛷🎅🦌🦌'],
        ['christmas-tree christmas-tree-left', '🎄'],
        ['christmas-tree christmas-tree-right', '🎄'],
        ['christmas-gifts christmas-gifts-left', '🎁🎁🎁'],
        ['christmas-gifts christmas-gifts-right', '🎁🎁🎁'],
        ['christmas-santa', '🎅'],
        ['christmas-deer christmas-deer-left', '🦌'],
        ['christmas-deer christmas-deer-right', '🦌'],
        ['christmas-snowman', '☃']
    ].forEach(([className, symbol]) => {
        const object = document.createElement('span');
        object.className = className;
        if (className.includes('christmas-tree')) {
            object.innerHTML = `<img src="https://images.unsplash.com/photo-1543589077-47d81606c1bf?auto=format&fit=crop&w=700&q=88" alt="A classic decorated Christmas tree with red, gold, green ornaments and warm lights">`;
        } else {
            object.textContent = symbol;
        }
        christmasObjects.append(object);
    });
    background.append(christmasObjects);
    document.body.append(background);

    const seasons = [
        { name: 'winter', icon: '❄', mood: 'A season for quiet growth' },
        { name: 'spring', icon: '✿', mood: 'A season for new beginnings' },
        { name: 'summer', icon: '☼', mood: 'A season for bright energy' },
        { name: 'autumn', icon: '🍂', mood: 'A season for gentle change' }
    ];

    const getCurrentSeason = () => {
        const month = new Date().getMonth();
        if (month === 11 || month <= 1) return seasons[0];
        if (month <= 4) return seasons[1];
        if (month <= 7) return seasons[2];
        return seasons[3];
    };

    const applySeason = () => {
        const season = getCurrentSeason();
        document.documentElement.dataset.season = season.name;

        const indicator = document.querySelector('.seasonal-indicator');
        if (!indicator) return;

        indicator.setAttribute('aria-label', `${season.name}: ${season.mood}`);
        indicator.querySelector('.seasonal-indicator-icon').textContent = season.icon;
        indicator.querySelector('.seasonal-indicator-label').textContent =
            `${season.name.charAt(0).toUpperCase()}${season.name.slice(1)} · ${season.mood}`;
    };

    const scheduleMidnightUpdate = () => {
        const now = new Date();
        const midnight = new Date(now);
        midnight.setHours(24, 0, 0, 0);
        window.setTimeout(() => {
            applySeason();
            scheduleMidnightUpdate();
        }, Math.max(1000, midnight.getTime() - now.getTime()));
    };

    applySeason();
    scheduleMidnightUpdate();
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) applySeason();
    });
})();
