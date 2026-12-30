/**
 * @typedef {'Trusted'|'Reliable'|'Credible'|'Neutral'|'Questionable'|'Suspicious'|'Banned'} TrustRank
 * @typedef {{trust: TrustRank}} DisplayRanks
 * @typedef {{trust?: TrustRank|null}} DisplayRankOverrides
 * @typedef {{show_ranks?: boolean, display_ranks?: DisplayRankOverrides, [key: string]: any}} UserSettings
 * @typedef {{id: number, display_ranks?: DisplayRanks|null, settings?: UserSettings, [key: string]: any}} User
 */
export type TrustRank = 'Trusted' | 'Reliable' | 'Credible' | 'Neutral' | 'Questionable' | 'Suspicious' | 'Banned';
export type DisplayRanks = {
    trust: TrustRank;
};
export type DisplayRankOverrides = {
    trust?: TrustRank | null;
};
export type UserSettings = {
    show_ranks?: boolean;
    display_ranks?: DisplayRankOverrides;
    [key: string]: any;
};
export type User = {
    id: number;
    display_ranks?: DisplayRanks | null;
    settings?: UserSettings;
    [key: string]: any;
};
export type RankInfo<T extends string | number> = {
    rank: T;
    label: string;
    description: string;
    requirements: string[];
    benefits: string[];
    restrictions: string[];
};
export type UserStatus = {
    trust: RankInfo<TrustRank> & {
        ranks: RankInfo<TrustRank>[];
    };
    display_ranks: DisplayRanks;
    display_rank_options: {
        trust: TrustRank[];
    };
    display_settings: {
        show_ranks: boolean;
        display_ranks: {
            trust: TrustRank | null;
        };
    };
};
export type NoteRatingSummary = {
    helpfulCount: number;
    totalRatingCount: number;
    myRating: boolean | null;
};
export type NoteReasonSide = 'create' | 'positive' | 'negative';
export type NoteReasonTag = {
    code: string;
    side: NoteReasonSide;
    label: string;
    description: string | null;
    sortOrder: number;
};
export type CommunityNote = {
    id: number;
    postId: number;
    userId: number;
    content: string;
    sources: {
        url: string;
        title?: string;
    }[];
    status: 'limited' | 'review' | 'public' | 'rejected';
    stage: number;
    publishedAt: string | null;
    createdAt: string | null;
    updatedAt: string | null;
    helpfulCount: number;
    totalRatingCount: number;
    myRating: boolean | null;
    reasons: {
        side: NoteReasonSide;
        code: string;
    }[];
    eligible?: boolean;
};
export type UserBrief = {
    id: number;
    nyaitter_id: string;
    handle_id: string | null;
    name: string;
    icon_data: string | null;
    icon_available: boolean;
    admin: boolean;
    verify: boolean;
    is_imposter: boolean;
    group_badges: object[];
    post_group_badges: object[];
    display_ranks: DisplayRanks | null;
};
export type PostAttachment = {
    id: string;
    key: string;
    type: string;
    name?: string;
    mask?: boolean;
    width?: number;
    height?: number;
    poll_id?: number | string;
    poll?: object | null;
    [key: string]: any;
};
export type Post = {
    id: number;
    userid: number;
    content: string;
    view_content?: string;
    tags: string[];
    genres: string[];
    mask: boolean;
    mask_reason: string | null;
    language: string | null;
    lock: boolean;
    announcement: boolean;
    attachments: PostAttachment[];
    reply_id: number | null;
    created_at: string;
    updatedAt: string;
    group_id: number | null;
    scheduled_at: string | null;
    group_announcement: boolean;
    group: {
        id: number;
        name: string;
        icon_data: string | null;
        can_moderate: boolean;
    } | null;
    user?: UserBrief | null;
    author?: UserBrief | null;
    reply_control: string;
    can_reply: boolean;
    private: boolean;
    repost_to: any;
    reply_to_post: Post | null;
    reposted_post: Post | null;
    like_count: number;
    star_count: number;
    reply_count: number;
    repost_count: number;
    impression_view_count: number;
    impression_reaction_count: number;
    impression_detail_count: number;
    impression_count: number;
    liked_by_me: boolean;
    starred_by_me: boolean;
    /**
     * 本人が公開済みのリポストまたは引用を持っている場合に true。
     */
    reposted_by_me?: boolean;
    recommendation_penalty: number;
    age_rating: number;
    community_notes: object[];
    community_notes_eligible: boolean;
};
export type PostMetrics = {
    post_id: number;
    like_count: number;
    star_count: number;
    reply_count: number;
    repost_count: number;
    liked_by_me: boolean;
    starred_by_me: boolean;
    reposted_by_me: boolean;
};
export type PostRepostStateEvent = {
    type: 'post_repost_state';
    post_id: number;
    reposted_by_me: boolean;
    action_id?: string;
    success?: true;
} | {
    type: 'post_repost_state';
    action_id: string;
    success: boolean;
    post_id?: number;
};
export type RequestOptions = {
    method?: string;
    body?: any;
    query?: Record<string, any>;
    headers?: Record<string, string>;
    signal?: AbortSignal | null;
    cache?: RequestCache;
};
export type IceServersInfo = {
    ice_servers?: object[];
    ice_transport_policy?: string;
    bundle_policy?: string;
    rtcp_mux_policy?: string;
};
export type ConnectEventPayload = {
    type: string;
    instance_id: string;
    roster?: any;
    joined_user_id?: number | null;
    left_user_id?: number | null;
    from_user_id?: number;
    data?: any;
    memory?: string | null;
    user_id?: number;
    message?: string;
};
export type SpaceEventPayload = {
    type: string;
    space_id: string;
    channel_id?: string;
    message?: any;
    user?: object | null;
    message_id?: string;
    user_id?: number;
    from_user_id?: number;
    data?: any;
    roster?: any;
    joined_user_id?: number | null;
    left_user_id?: number | null;
};
export type ServerStatus = {
    server: string;
    timestamp: string;
    database: string;
    identity: object;
    client_config: {
        api_endpoint: string;
        user_file_endpoint: string;
        share_url: string;
        post_share_url: string;
        turnstile_site_key: string;
        push: {
            enabled: boolean;
            vapid_public_key: string;
        };
        resource_links: object[];
        widget_links: object[];
        ui: object;
    };
    auth_methods: string[];
    turnstile: {
        enabled: boolean;
    };
    client_limits: object;
};
/**
 * @template {string|number} T
 * @typedef {{rank: T, label: string, description: string, requirements: string[], benefits: string[], restrictions: string[]}} RankInfo
 */
/**
 * 実ランクは trust、表示用は display_ranks を参照します。実スコアは含みません。
 * @typedef {object} UserStatus
 * @property {RankInfo<TrustRank> & {ranks: RankInfo<TrustRank>[]}} trust
 * @property {DisplayRanks} display_ranks
 * @property {{trust: TrustRank[]}} display_rank_options
 * @property {{show_ranks: boolean, display_ranks: {trust: TrustRank|null}}} display_settings
 */
/**
 * @typedef {{helpfulCount: number, totalRatingCount: number, myRating: boolean|null}} NoteRatingSummary
 * @typedef {'create'|'positive'|'negative'} NoteReasonSide
 * @typedef {{code: string, side: NoteReasonSide, label: string, description: string|null, sortOrder: number}} NoteReasonTag
 * @typedef {object} CommunityNote
 * @property {number} id
 * @property {number} postId
 * @property {number} userId
 * @property {string} content
 * @property {{url: string, title?: string}[]} sources
 * @property {'limited'|'review'|'public'|'rejected'} status
 * @property {number} stage
 * @property {string|null} publishedAt
 * @property {string|null} createdAt
 * @property {string|null} updatedAt
 * @property {number} helpfulCount
 * @property {number} totalRatingCount
 * @property {boolean|null} myRating
 * @property {{side: NoteReasonSide, code: string}[]} reasons
 * @property {boolean} [eligible]
 */
/**
 * @typedef {{id: number, nyaitter_id: string, handle_id: string|null, name: string, icon_data: string|null, icon_available: boolean, admin: boolean, verify: boolean, is_imposter: boolean, group_badges: object[], post_group_badges: object[], display_ranks: DisplayRanks|null}} UserBrief
 * @typedef {{id: string, key: string, type: string, name?: string, mask?: boolean, width?: number, height?: number, poll_id?: number|string, poll?: object|null, [key: string]: any}} PostAttachment
 */
/**
 * @typedef {object} Post
 * @property {number} id
 * @property {number} userid
 * @property {string} content
 * @property {string} [view_content]
 * @property {string[]} tags
 * @property {string[]} genres
 * @property {boolean} mask
 * @property {string|null} mask_reason
 * @property {string|null} language
 * @property {boolean} lock
 * @property {boolean} announcement
 * @property {PostAttachment[]} attachments
 * @property {number|null} reply_id
 * @property {string} created_at
 * @property {string} updatedAt
 * @property {number|null} group_id
 * @property {string|null} scheduled_at
 * @property {boolean} group_announcement
 * @property {{id: number, name: string, icon_data: string|null, can_moderate: boolean}|null} group
 * @property {UserBrief|null} [user]
 * @property {UserBrief|null} [author]
 * @property {string} reply_control
 * @property {boolean} can_reply
 * @property {boolean} private
 * @property {any} repost_to
 * @property {Post|null} reply_to_post
 * @property {Post|null} reposted_post
 * @property {number} like_count
 * @property {number} star_count
 * @property {number} reply_count
 * @property {number} repost_count
 * @property {number} impression_view_count
 * @property {number} impression_reaction_count
 * @property {number} impression_detail_count
 * @property {number} impression_count
 * @property {boolean} liked_by_me
 * @property {boolean} starred_by_me
 * @property {boolean} [reposted_by_me] 本人が公開済みのリポストまたは引用を持っている場合に true。
 * @property {number} recommendation_penalty
 * @property {number} age_rating
 * @property {object[]} community_notes
 * @property {boolean} community_notes_eligible
 */
/**
 * @typedef {{post_id: number, like_count: number, star_count: number, reply_count: number, repost_count: number, liked_by_me: boolean, starred_by_me: boolean, reposted_by_me: boolean}} PostMetrics
 * @typedef {{type: 'post_repost_state', post_id: number, reposted_by_me: boolean, action_id?: string, success?: true} | {type: 'post_repost_state', action_id: string, success: boolean, post_id?: number}} PostRepostStateEvent
 */
/**
 * @typedef {{method?: string, body?: any, query?: Record<string, any>, headers?: Record<string, string>, signal?: AbortSignal|null, cache?: RequestCache}} RequestOptions
 * @typedef {{ice_servers?: object[], ice_transport_policy?: string, bundle_policy?: string, rtcp_mux_policy?: string}} IceServersInfo
 */
/**
 * サーバーから届く Realtime ペイロードは snake_case のままです。
 * @typedef {object} ConnectEventPayload
 * @property {string} type
 * @property {string} instance_id
 * @property {any} [roster]
 * @property {number|null} [joined_user_id]
 * @property {number|null} [left_user_id]
 * @property {number} [from_user_id]
 * @property {any} [data]
 * @property {string|null} [memory]
 * @property {number} [user_id]
 * @property {string} [message]
 */
/**
 * @typedef {object} SpaceEventPayload
 * @property {string} type
 * @property {string} space_id
 * @property {string} [channel_id]
 * @property {any} [message]
 * @property {object|null} [user]
 * @property {string} [message_id]
 * @property {number} [user_id]
 * @property {number} [from_user_id]
 * @property {any} [data]
 * @property {any} [roster]
 * @property {number|null} [joined_user_id]
 * @property {number|null} [left_user_id]
 */
/**
 * @typedef {object} ServerStatus
 * @property {string} server
 * @property {string} timestamp
 * @property {string} database
 * @property {object} identity
 * @property {{api_endpoint: string, user_file_endpoint: string, share_url: string, post_share_url: string, turnstile_site_key: string, push: {enabled: boolean, vapid_public_key: string}, resource_links: object[], widget_links: object[], ui: object}} client_config
 * @property {string[]} auth_methods
 * @property {{enabled: boolean}} turnstile
 * @property {object} client_limits
 */
export {};
