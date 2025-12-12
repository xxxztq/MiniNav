// 扩展版本不需要 GitHub 星标功能，返回空数据
export function useGitHubStars() {
    return {
        stars: null,
        loading: false,
        error: null
    };
}
