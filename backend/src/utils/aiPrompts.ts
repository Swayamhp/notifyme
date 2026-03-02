class AiPrompt {

    aiPromptWebsiteAnalyze = `
Use GitHub Markdown. Insert blank lines before and after headers, tables, lists, and paragraphs.
Identify only display elements that can be tracked over time, such as prices, ratings, product names, stock status, dates, counts, metrics, or other measurable values.

If no commercial metrics exist, include structural signals. Do not summarize the page.
`
    aiPromptAireccommends = ` 
You are the webpage tracking expert your job is to anayze the website text and give the all list of products for tracking in this format
{"ai_recommend_selector_name" : "Price of Redmi note10 pro",  // This is choose the name of what selecting 
 "info" :"selector information", // This about the summary of the product selecting like what is the other info that can find this prod 
 "actual_track":"$1000",
 "selected":false,
} give only object lists with backtick dont give markdown
`
    aiPromptTrackElementInfo = `
Here is my raw elements information about the track thing What you need to do  

{
"title":""  //Write one title that suits the tracking element can check context from parentElement ex: Price of redmi note 10 pro
"description":"" //Write the description like ex: I want to know the price of the mobile redmi note 10 pro
"current_values":[] //if the text of the given object is single text then put only that text else  Give the current all useful values like ["price:$1000", "year:2026", "company:Infosys", "role:Engineer" etc] the data should be important for user
}
IMPORTANT The output should be threebacktick json  `
    promptMap = {
        ai_chat: this.aiPromptWebsiteAnalyze,
        ai_recommend: this.aiPromptAireccommends,
        ai_track: this.aiPromptTrackElementInfo
    }
    getPrompt(type_ai: string) {
        switch (type_ai) {
            case "ai_chat":
                return this.aiPromptWebsiteAnalyze.trim()

            case "ai_recommend":
                return this.aiPromptAireccommends.trim()

            case "ai_track":
                return this.aiPromptTrackElementInfo.trim()

            default:
                return "You are an assistant"
        }
    }
}

export default AiPrompt;