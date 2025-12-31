// Récupère l'ID du message depuis l'URL
function getMessageId() {
    const params = new URLSearchParams(window.location.search);
    const urlId = params.get('m');
    
    if (urlId && parseInt(urlId) > 0 && parseInt(urlId) <= DREADLORD_MESSAGES.length) {
        return parseInt(urlId);
    }
    
    // Sinon, message aléatoire avec pondération par catégorie
    return getWeightedRandomMessage();
}

// Récupère un message aléatoire avec pondération
function getWeightedRandomMessage() {
    const hour = new Date().getHours();
    
    // Pondération contextuelle par heure
    let categoryWeights = {
        force: 1,
        transformation: 1,
        renaissance: 1,
        sagesse: 1
    };
    
    // La nuit: plus de renaissance et sagesse
    if (hour >= 22 || hour <= 5) {
        categoryWeights.renaissance = 2;
        categoryWeights.sagesse = 2;
    }
    
    // Le matin: force et courage
    if (hour >= 6 && hour <= 11) {
        categoryWeights.force = 2;
    }
    
    // L'après-midi: transformation
    if (hour >= 12 && hour <= 17) {
        categoryWeights.transformation = 2;
    }
    
    // Le soir: sagesse et transformation
    if (hour >= 18 && hour <= 21) {
        categoryWeights.sagesse = 1.5;
        categoryWeights.transformation = 1.5;
    }
    
    // Crée un pool pondéré
    let weightedPool = [];
    DREADLORD_MESSAGES.forEach(msg => {
        const weight = categoryWeights[msg.category] || 1;
        for (let i = 0; i < weight; i++) {
            weightedPool.push(msg.id);
        }
    });
    
    const randomId = weightedPool[Math.floor(Math.random() * weightedPool.length)];
    return randomId;
}

// Récupère le message par ID
function getMessageById(id) {
    const message = DREADLORD_MESSAGES.find(m => m.id === id);
    return message || DREADLORD_MESSAGES[0];
}

// Récupère le prochain message de la chaîne
function getNextChainMessage(currentId) {
    const message = getMessageById(currentId);
    if (message.chain && message.chain.length > 0) {
        return message.chain[0]; // Retourne le premier de la chaîne
    }
    return null;
}

// Animation de texte lettre par lettre
function typeMessage(element, text, speed = 30) {
    return new Promise((resolve) => {
        element.textContent = '';
        let index = 0;
        
        function type() {
            if (index < text.length) {
                element.textContent += text[index];
                index++;
                setTimeout(type, speed);
            } else {
                resolve();
            }
        }
        
        type();
    });
}

// Génère un nouvel ID unique pour transmission
function generateNewMessageId() {
    return getWeightedRandomMessage();
}

// Copie le lien dans le presse-papiers
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        console.log('Link copied to clipboard');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// État de l'app
let currentMessageId = getMessageId();
let nextChainId = getNextChainMessage(currentMessageId);

const wishesScreen = document.getElementById('wishes-screen');
const entranceScreen = document.getElementById('entrance-screen');
const revelationScreen = document.getElementById('revelation-screen');
const receiveBtn = document.getElementById('receive-btn');
const messageText = document.getElementById('message-text');
const transmitBtn = document.getElementById('transmit-btn');
const anotherBtn = document.getElementById('another-btn');

// Ajoute la catégorie du message en mini-texte
function showMessageCategory() {
    const message = getMessageById(currentMessageId);
    const categoryLabel = document.createElement('div');
    categoryLabel.style.cssText = 'font-size: 0.7rem; color: rgba(255, 23, 68, 0.6); margin-bottom: 0.5rem; text-transform: uppercase; letter-spacing: 0.1em;';
    categoryLabel.textContent = `— ${message.category.toUpperCase()}`;
    messageText.parentElement.insertBefore(categoryLabel, messageText);
    
    // Animation du label
    categoryLabel.style.animation = 'fadeInText 1s ease-in-out';
}

// Événement: Recevoir le message initial
receiveBtn.addEventListener('click', async () => {
    // Transition vers révélation
    entranceScreen.classList.remove('active');
    
    // Petit délai pour effet dramatique
    setTimeout(() => {
        revelationScreen.classList.add('active');
        
        // Attendre que l'écran soit visible
        setTimeout(() => {
            showMessageCategory();
            const message = getMessageById(currentMessageId);
            messageText.setAttribute('data-message-id', currentMessageId);
            typeMessage(messageText, message.text, 20);
            
            // Affiche un indice si chaîne disponible
            if (nextChainId) {
                setTimeout(() => {
                    const hint = document.createElement('div');
                    hint.style.cssText = 'font-size: 0.8rem; color: rgba(255, 23, 68, 0.4); margin-top: 1rem; text-align: center;';
                    hint.textContent = '✦ Une suite t\'attend ✦';
                    document.querySelector('.message-container').appendChild(hint);
                }, 4000);
            }
        }, 100);
    }, 300);
});

// Événement: Transmettre le message tel quel
transmitBtn.addEventListener('click', () => {
    const baseUrl = window.location.origin + window.location.pathname;
    const transmitUrl = `${baseUrl}?m=${currentMessageId}`;
    
    copyToClipboard(transmitUrl);
    
    // Feedback visuel
    const originalText = transmitBtn.textContent;
    transmitBtn.textContent = 'LIEN COPIÉ ✓';
    transmitBtn.style.borderColor = '#00ff00';
    transmitBtn.style.color = '#00ff00';
    transmitBtn.style.boxShadow = '0 0 20px rgba(0, 255, 0, 0.8)';
    
    setTimeout(() => {
        transmitBtn.textContent = originalText;
        transmitBtn.style.borderColor = '';
        transmitBtn.style.color = '';
        transmitBtn.style.boxShadow = '';
    }, 2000);
});

// Événement: Recevoir un autre message
anotherBtn.addEventListener('click', () => {
    currentMessageId = generateNewMessageId();
    nextChainId = getNextChainMessage(currentMessageId);
    
    // Effect de transition
    messageText.style.opacity = '0';
    
    // Retire le hint s'il existe
    const hint = document.querySelector('.message-container div:last-child');
    if (hint && hint.textContent.includes('Une suite')) {
        hint.remove();
    }
    
    setTimeout(() => {
        messageText.innerHTML = ''; // Nettoie les anciens éléments
        showMessageCategory();
        const message = getMessageById(currentMessageId);
        messageText.setAttribute('data-message-id', currentMessageId);
        typeMessage(messageText, message.text, 20);
        messageText.style.opacity = '1';
        
        // Affiche un indice si chaîne disponible
        if (nextChainId) {
            setTimeout(() => {
                const hint = document.createElement('div');
                hint.style.cssText = 'font-size: 0.8rem; color: rgba(255, 23, 68, 0.4); margin-top: 1rem; text-align: center;';
                hint.textContent = '✦ Une suite t\'attend ✦';
                document.querySelector('.message-container').appendChild(hint);
            }, 2500);
        }
    }, 300);
});

// Initialisation: Si un ID est passé en URL, on affiche directement la révélation
window.addEventListener('load', () => {
    const params = new URLSearchParams(window.location.search);
    
    // Lance des particules magiques supplémentaires pendant les 10 secondes
    const magicDuration = 10000; // 10 secondes pour la magie
    launchMagicSparkles(magicDuration);
    
    // Transition depuis écran de voeux vers entrée ou révélation après 10 secondes
    setTimeout(() => {
        wishesScreen.classList.remove('active');
        createConfetti(); // Lance confettis à la transition
        
        if (params.get('m')) {
            // Si un message est spécifié, va directement à la révélation
            revelationScreen.classList.add('active');
            setTimeout(() => {
                showMessageCategory();
                const message = getMessageById(currentMessageId);
                typeMessage(messageText, message.text, 20);
                
                if (nextChainId) {
                    setTimeout(() => {
                        const hint = document.createElement('div');
                        hint.style.cssText = 'font-size: 0.8rem; color: rgba(255, 23, 68, 0.4); margin-top: 1rem; text-align: center;';
                        hint.textContent = '✦ Une suite t\'attend ✦';
                        document.querySelector('.message-container').appendChild(hint);
                    }, 2000);
                }
            }, 100);
        } else {
            // Sinon, va à l'écran d'entrée
            entranceScreen.classList.add('active');
        }
    }, 10000);
    
    // Clic sur écran de voeux pour accélérer la transition
    wishesScreen.addEventListener('click', () => {
        wishesScreen.classList.remove('active');
        createConfetti(); // Lance confettis au clic aussi
        
        if (params.get('m')) {
            revelationScreen.classList.add('active');
            setTimeout(() => {
                showMessageCategory();
                const message = getMessageById(currentMessageId);
                typeMessage(messageText, message.text, 20);
                
                if (nextChainId) {
                    setTimeout(() => {
                        const hint = document.createElement('div');
                        hint.style.cssText = 'font-size: 0.8rem; color: rgba(255, 23, 68, 0.4); margin-top: 1rem; text-align: center;';
                        hint.textContent = '✦ Une suite t\'attend ✦';
                        document.querySelector('.message-container').appendChild(hint);
                    }, 2000);
                }
            }, 100);
        } else {
            entranceScreen.classList.add('active');
        }
    });
});

// Gestion du raccourci clavier (Enter pour recevoir le message)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        if (entranceScreen.classList.contains('active')) {
            receiveBtn.click();
        }
    }
    // Espace pour message suivant
    if (e.key === ' ' && revelationScreen.classList.contains('active')) {
        e.preventDefault();
        anotherBtn.click();
    }
});

// === EFFETS MAGIQUES CONFETTI ===
function createConfetti() {
    const confettiCount = 30;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        
        // Couleurs alternées
        if (i % 3 === 0) {
            confetti.style.background = '#1e64ff';
        } else if (i % 3 === 1) {
            confetti.style.background = '#ff1744';
        } else {
            confetti.style.background = '#ffffff';
        }
        
        document.body.appendChild(confetti);
        
        // Déclenche l'animation
        setTimeout(() => {
            confetti.classList.add('active');
        }, i * 50);
        
        // Nettoie après l'animation
        setTimeout(() => {
            confetti.remove();
        }, 4000 + i * 50);
    }
}

/* ========== MAGIC SPARKLES POUR WISHES SCREEN ========== */
function launchMagicSparkles(duration) {
    const wishesScreen = document.getElementById('wishes-screen');
    const sparkleCount = 60; // 60 étincelles pendant 10s
    const interval = duration / sparkleCount;
    
    // Lance les étincelles à intervalle régulier
    for (let i = 0; i < sparkleCount; i++) {
        setTimeout(() => {
            if (!wishesScreen.classList.contains('active')) return; // Stop si écran fermé
            
            const sparkle = document.createElement('div');
            sparkle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                border-radius: 50%;
                pointer-events: none;
                z-index: 15;
            `;
            
            // Position aléatoire
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            sparkle.style.left = x + 'px';
            sparkle.style.top = y + 'px';
            
            // Couleurs magiques (or, bleu, rouge)
            const colors = ['#ffd700', '#1e64ff', '#ff1744', '#ffed4e', '#ffffff'];
            const color = colors[Math.floor(Math.random() * colors.length)];
            sparkle.style.background = color;
            sparkle.style.boxShadow = `0 0 8px ${color}, 0 0 16px ${color}`;
            
            document.body.appendChild(sparkle);
            
            // Animation de montée + disparition
            sparkle.animate([
                { 
                    opacity: '1',
                    transform: 'translateY(0px) scale(1)'
                },
                {
                    opacity: '0.7',
                    transform: 'translateY(-60px) scale(1.2)'
                },
                {
                    opacity: '0',
                    transform: 'translateY(-120px) scale(0.5)'
                }
            ], {
                duration: 1200 + Math.random() * 800,
                easing: 'ease-out'
            });
            
            // Cleanup
            setTimeout(() => sparkle.remove(), 2000);
        }, i * interval);
    }
    
    // Bonus: Pulse d'énergie au milieu (5s)
    setTimeout(() => {
        if (!wishesScreen.classList.contains('active')) return;
        createPulseWave();
    }, 5000);
}

/* ========== PULSE WAVE MAGIQUE ========== */
function createPulseWave() {
    const pulse = document.createElement('div');
    pulse.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        width: 100px;
        height: 100px;
        border: 2px solid #ffd700;
        border-radius: 50%;
        pointer-events: none;
        z-index: 14;
        box-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
        transform: translate(-50%, -50%);
    `;
    
    document.body.appendChild(pulse);
    
    // Animation d'expansion
    pulse.animate([
        {
            width: '100px',
            height: '100px',
            opacity: '1',
            boxShadow: '0 0 20px rgba(255, 215, 0, 0.8)'
        },
        {
            width: '400px',
            height: '400px',
            opacity: '0.3',
            boxShadow: '0 0 50px rgba(255, 215, 0, 0.4)'
        },
        {
            width: '800px',
            height: '800px',
            opacity: '0',
            boxShadow: '0 0 80px rgba(255, 215, 0, 0)'
        }
    ], {
        duration: 2000,
        easing: 'ease-out'
    });
    
    setTimeout(() => pulse.remove(), 2100);
}

/* ========== PARTAGE SOCIAL ========== */
function getShareUrl() {
    const currentMessageId = document.querySelector('.message-text').getAttribute('data-message-id');
    const baseUrl = window.location.origin + window.location.pathname;
    return `${baseUrl}?m=${currentMessageId}`;
}

function getShareText(shortText = false) {
    const messageText = document.querySelector('.message-text').textContent.trim();
    if (shortText) {
        return `"${messageText.substring(0, 100)}..." - THE UNSIGNED`;
    }
    return `"${messageText}" - THE UNSIGNED`;
}

// Twitter/X
document.getElementById('share-twitter')?.addEventListener('click', () => {
    const url = getShareUrl();
    const text = encodeURIComponent(`${getShareText(true)} ${url}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank', 'width=500,height=600');
});

// Facebook
document.getElementById('share-facebook')?.addEventListener('click', () => {
    const url = getShareUrl();
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank', 'width=500,height=600');
});

// Telegram
document.getElementById('share-telegram')?.addEventListener('click', () => {
    const url = getShareUrl();
    const text = encodeURIComponent(getShareText(true));
    window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${text}`, '_blank', 'width=500,height=600');
});

// WhatsApp
document.getElementById('share-whatsapp')?.addEventListener('click', () => {
    const url = getShareUrl();
    const text = encodeURIComponent(`${getShareText(true)}\n\n${url}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
});

// LinkedIn
document.getElementById('share-linkedin')?.addEventListener('click', () => {
    const url = getShareUrl();
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank', 'width=500,height=600');
});
