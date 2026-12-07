mod routes;

use axum::{
    response::Redirect,
    routing::get,
    Router,
};
use std::net::SocketAddr;
use tower_http::{services::ServeDir, trace::TraceLayer};

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt::init();

    let app = Router::new()
        .route("/", get(|| async { Redirect::permanent("/shuttlenex") }))
        .route("/shuttlenex", get(routes::shuttlenex::index_handler))
        .route("/shuttlenex/", get(routes::shuttlenex::index_handler))
        .route("/shuttlenex/portfolio", get(routes::shuttlenex::portfolio_handler))
        .route("/shuttlenex/portfolio/", get(routes::shuttlenex::portfolio_handler))
        .route("/shuttlenex/api/projects", get(routes::shuttlenex::api_projects_handler))
        .nest_service("/shuttlenex/static", ServeDir::new("static/shuttlenex"))
        .route("/api/health", get(|| async { "OK" }))
        .layer(TraceLayer::new_for_http());

    let addr = SocketAddr::from(([0, 0, 0, 0], 8080));
    let listener = tokio::net::TcpListener::bind(addr).await.unwrap();
    tracing::info!("ShuttleNex berjalan di http://{}", addr);
    axum::serve(listener, app).await.unwrap();
}
