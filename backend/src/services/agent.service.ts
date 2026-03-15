export async function handleAgentAction(pageData: any) {

  const elements = pageData.elements;

  const applyButton = elements.find(
    (el: any) => el.tag === "button" && el.text.includes("Apply")
  );

  if (applyButton) {
    return {
      action: "click",
      selector: applyButton.selector
    };
  }

  return {
    action: "none"
  };

}