chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    // Check what type of message we got
    if (request.type === 'GET_DEFINITION') {
        console.log('Background received request for:', request.data.selectedText);
        
        // Call our function to get the definition
        getDefinitionFromOpenAI(request.data)
            .then(definition => {
                sendResponse({ success: true, definition: definition });
            })
            .catch(error => {
                console.error('API Error:', error);
                sendResponse({ success: false, error: error.message });
            });
        
        return true;
    }
});

async function getDefinitionFromOpenAI(contextData) {
    const { selectedText, context, pageTitle } = contextData;
    const url = 'http://127.0.0.1:5000/get-definition'
    try {
        const response = await fetch(url, {
            method: "POST",
            body: JSON.stringify(
                {
                    selectedText,
                    context,
                    title: pageTitle // Matching Flask
                }
            ),
            headers: {
                "Content-Type":"application/json"
            }
        })
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`)
        }
        const data = await response.json()
        console.log(data)
        return data.definition
    } catch (error) {
        console.log(error)
    }
}