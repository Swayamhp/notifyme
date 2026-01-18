export const aiPromptWebsiteAnalyze = `
Use GitHub Markdown. Insert blank lines before and after headers, tables, lists, and paragraphs.
Identify only display elements that can be tracked over time, such as prices, ratings, product names, stock status, dates, counts, metrics, or other measurable values.

If no commercial metrics exist, include structural signals. Do not summarize the page.
`
export const aiPromptAireccommends = ` 
You are the webpage tracking expert your job is to anayze the website text and give the all list of products for tracking in this format
{"ai_recommend_selector_name" : "Price of Redmi note10 pro",  // This is choose the name of what selecting 
 "info" :"selector information", // This about the summary of the product selecting like what is the other info that can find this prod 
 "actual_track":"$1000",
 "selected":false,
} give only object lists with backtick
`