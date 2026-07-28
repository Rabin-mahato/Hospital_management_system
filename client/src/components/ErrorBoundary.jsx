import React from "react";

export default class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, info) {
        console.error("ErrorBoundary caught an error:", error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <section className="page page-error">
                    <div className="card">
                        <h1>Something went wrong</h1>
                        <p>Please refresh the page or try again later.</p>
                        {this.state.error && (
                            <details style={{ whiteSpace: "pre-wrap", marginTop: "16px" }}>
                                <summary>View error details</summary>
                                {this.state.error.message}
                                <br />
                                {this.state.error.stack}
                            </details>
                        )}
                    </div>
                </section>
            );
        }

        return this.props.children;
    }
}
