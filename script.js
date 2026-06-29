const input = document.getElementById("deckInput");

document.getElementById("shuffleBtn").addEventListener("click", () => 
{
    const expanded = [];

    const lines = input.value
        .split("\n")
        .map(line => line.trim())
        .filter(line => line.length);

    for (const line of lines) 
    {
        const match = line.match(/^(\d+)\s*(.*)$/);
        if (!match) continue;
        const quantity = parseInt(match[1], 10);
        let card = match[2].trim();
        card = card.replace(/^x\s*/i, "");

        for (let i = 0; i < quantity; i++) 
        {
            expanded.push(`1x ${card}`);
        }
    }

    for (let i = expanded.length - 1; i > 0; i--) 
    {
        const j = Math.floor(Math.random() * (i + 1));
        [expanded[i], expanded[j]] = [expanded[j], expanded[i]];
    }

    input.value = expanded.join("\n");
});

document.getElementById("copyBtn").addEventListener("click", async () => 
{
    try 
    {
        await navigator.clipboard.writeText(input.value);
    } 
    catch 
    {
        alert("Copy failed.");
    }
});