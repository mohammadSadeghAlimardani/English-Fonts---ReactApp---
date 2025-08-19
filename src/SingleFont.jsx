const SingleFont = (props) => {
    const { fontFamily } = props;
    return (
        <div className="single-font">
            <h2>{fontFamily}</h2>
            <h3 style={{ fontFamily: fontFamily }}>1 2 3 4 5 6 7 8 9 0</h3>
            <p style={{ fontFamily: fontFamily }}>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Corrupti illum saepe temporibus eveniet beatae nobis provident
                maxime perspiciatis voluptates sed.
            </p>
        </div>
    );
};

export default SingleFont;
