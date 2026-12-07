use axum::{response::Html, Json};
use serde::Serialize;

#[derive(Serialize)]
pub struct Project {
    pub title: String,
    pub description: String,
    pub image: String,
    pub url: String,
    pub tag: String,
    pub tech: Vec<String>,
}

pub async fn index_handler() -> Html<&'static str> {
    Html(include_str!("../../static/shuttlenex/index.html"))
}

pub async fn portfolio_handler() -> Html<&'static str> {
    Html(include_str!("../../static/shuttlenex/portfolio.html"))
}

pub async fn api_projects_handler() -> Json<Vec<Project>> {
    let projects = vec![
        Project {
            title: "Robot Pembersih Kaca".into(),
            description: "Landing page produk robot pembersih kaca otomatis. Menampilkan spesifikasi, galeri produk, dan formulir pemesanan yang terintegrasi.".into(),
            image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=900&q=80&auto=format&fit=crop".into(),
            url: "https://robot.rivetchan.qzz.io/".into(),
            tag: "Landing Page".into(),
            tech: vec!["HTML".into(), "CSS".into(), "JavaScript".into()],
        },
        Project {
            title: "Vetrantrix".into(),
            description: "Platform manajemen peternakan modern dengan dashboard real-time, pencatatan stok, dan laporan analitik. Membantu operasional peternakan jadi lebih efisien.".into(),
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80&auto=format&fit=crop".into(),
            url: "https://vetrantrix.com".into(),
            tag: "Web App".into(),
            tech: vec!["Rust".into(), "PostgreSQL".into(), "React".into()],
        },
        Project {
            title: "Badminton".into(),
            description: "Website seputar badminton — informasi turnamen, jadwal pertandingan, dan komunitas pecinta bulu tangkis. Desain modern dan responsif.".into(),
            image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=900&q=80&auto=format&fit=crop".into(),
            url: "#".into(),
            tag: "Portal".into(),
            tech: vec!["Next.js".into(), "Tailwind".into()],
        },
    ];
    Json(projects)
}
