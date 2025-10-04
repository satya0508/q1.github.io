/**
 * Q6 Event Tracker for Q1 - Portfolio Implementation
 * Captures all click events and page views across HTML tags and CSS Objects
 */

function initEventTracker() {
    const sessionId = 'Q1_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    let clickCount = 0;
    let pageViewCount = 0;
    
    console.log('🔥 Q1 Event Tracker Initialized');
    console.log('📊 Session ID:', sessionId);
    console.log('🎯 Project: Portfolio Website');
    
    // Track page view
    function trackPageView() {
        pageViewCount++;
        const pageData = {
            sessionId: sessionId,
            project: 'Q1-Portfolio',
            type: 'PAGE_VIEW',
            timestamp: new Date().toISOString(),
            url: window.location.href,
            title: document.title,
            referrer: document.referrer,
            viewportSize: `${window.innerWidth}x${window.innerHeight}`,
            loadTime: performance.timing.loadEventEnd - performance.timing.navigationStart
        };
        
        console.group('📄 Q1 PAGE VIEW TRACKED');
        console.log('Project:', pageData.project);
        console.log('URL:', pageData.url);
        console.log('Title:', pageData.title);
        console.log('Load Time:', pageData.loadTime + 'ms');
        console.log('Viewport:', pageData.viewportSize);
        console.log('Full Data:', pageData);
        console.groupEnd();
        
        return pageData;
    }
    
    // Track all click events
    function trackClickEvent(event) {
        clickCount++;
        const element = event.target;
        const rect = element.getBoundingClientRect();
        const computedStyle = window.getComputedStyle(element);
        
        const clickData = {
            sessionId: sessionId,
            project: 'Q1-Portfolio',
            type: 'CLICK_EVENT',
            clickNumber: clickCount,
            timestamp: new Date().toISOString(),
            element: {
                tagName: element.tagName.toLowerCase(),
                id: element.id || null,
                className: element.className || null,
                textContent: element.textContent?.trim().substring(0, 50) || null,
                attributes: getElementAttributes(element)
            },
            position: {
                clickX: event.clientX,
                clickY: event.clientY,
                elementX: rect.left,
                elementY: rect.top,
                elementWidth: rect.width,
                elementHeight: rect.height
            },
            cssProperties: {
                backgroundColor: computedStyle.backgroundColor,
                color: computedStyle.color,
                fontSize: computedStyle.fontSize,
                display: computedStyle.display,
                position: computedStyle.position
            },
            cssSelector: generateCSSSelector(element),
            url: window.location.href
        };
        
        console.group(`🖱️ Q1 CLICK EVENT #${clickCount}`);
        console.log('Project:', clickData.project);
        console.log('Element:', clickData.element.tagName);
        console.log('ID:', clickData.element.id || 'None');
        console.log('Classes:', clickData.element.className || 'None');
        console.log('Text:', clickData.element.textContent || 'None');
        console.log('Click Position:', `(${clickData.position.clickX}, ${clickData.position.clickY})`);
        console.log('CSS Selector:', clickData.cssSelector);
        console.log('CSS Properties:', clickData.cssProperties);
        console.log('Full Data:', clickData);
        console.groupEnd();
        
        return clickData;
    }
    
    // Helper function to get element attributes
    function getElementAttributes(element) {
        const attrs = {};
        for (let attr of element.attributes) {
            attrs[attr.name] = attr.value;
        }
        return attrs;
    }
    
    // Helper function to generate CSS selector
    function generateCSSSelector(element) {
        if (element.id) {
            return `#${element.id}`;
        }
        
        const path = [];
        let current = element;
        
        while (current && current.nodeType === Node.ELEMENT_NODE) {
            let selector = current.tagName.toLowerCase();
            
            if (current.className) {
                const classes = current.className.trim().split(/\s+/);
                if (classes.length > 0 && classes[0]) {
                    selector += '.' + classes.join('.');
                }
            }
            
            path.unshift(selector);
            current = current.parentNode;
            
            if (current && current.tagName === 'BODY') {
                path.unshift('body');
                break;
            }
        }
        
        return path.join(' > ');
    }
    
    // Initialize tracking
    function initialize() {
        // Track initial page view
        trackPageView();
        
        // Add click event listener to document
        document.addEventListener('click', trackClickEvent, true);
        
        // Track page visibility changes
        document.addEventListener('visibilitychange', function() {
            if (!document.hidden) {
                console.log('👁️ Q1 Page became visible');
            }
        });
        
        // Periodic summary (every 30 seconds)
        setInterval(function() {
            console.group('📊 Q1 TRACKING SUMMARY');
            console.log('Project: Q1-Portfolio');
            console.log('Session ID:', sessionId);
            console.log('Total Page Views:', pageViewCount);
            console.log('Total Clicks:', clickCount);
            console.log('Session Duration:', Math.round((Date.now() - parseInt(sessionId.split('_')[1])) / 1000) + 's');
            console.groupEnd();
        }, 30000);
        
        console.log('✅ Q1 Event Tracker Setup Complete');
        console.log('🎯 Tracking: Portfolio clicks, navigation, form interactions');
        console.log('📝 All events will be logged to console');
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize);
    } else {
        initialize();
    }
    
    // Return public interface
    return {
        getSessionId: () => sessionId,
        getStats: () => ({
            project: 'Q1-Portfolio',
            sessionId: sessionId,
            pageViews: pageViewCount,
            clicks: clickCount,
            duration: Math.round((Date.now() - parseInt(sessionId.split('_')[1])) / 1000)
        })
    };
}

// Auto-initialize the tracker
const q1Tracker = initEventTracker();