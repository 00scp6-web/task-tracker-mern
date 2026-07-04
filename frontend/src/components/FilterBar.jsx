function FilterBar() {
    return (
        <div>
            <input
                type="text"
                placeholder="Search Task"
                style={{
                    width:"100%",
                    padding:"10px",
                    marginBottom:"20px"
                }}
            />
        </div>
    );
}

export default FilterBar;