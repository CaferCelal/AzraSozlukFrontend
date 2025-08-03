export default function AdPlaceholder() {
    return (
        <div
        style={{
            display: "flex",
            flexDirection: "column",
            flex: "1, 1",
            gap: "1rem"
        }}>

        <div
            style={{
                width: "100%",
                height: 250,
                backgroundColor: "#f1f1f1",
                border: "2px dashed #ccc",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "#888",
                fontSize: "1.2rem",
                fontWeight: "bold",
                userSelect: "none",
            }}
        >
            Ad Space
        </div>

    <div
        style={{
            width: "100%",
            height: 250,
            backgroundColor: "#f1f1f1",
            border: "2px dashed #ccc",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#888",
            fontSize: "1.2rem",
            fontWeight: "bold",
            userSelect: "none",
        }}
    >
        Ad Space
    </div>
        </div>
    );
}
