import { Send } from "lucide-react";
import CommentCard from "./CommentCard";

function CommentsSection({ comments = [], emptyLabel = "No comments yet" }) {
    return (
        <div className="rounded-md border border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-900">
            <div className="px-5 py-4 border-b border-neutral-100 dark:border-neutral-800">
                <h2 className="text-sm font-semibold text-neutral-800 dark:text-neutral-50">
                    Comments
                </h2>
            </div>

            <div className="px-5">
                {comments.length === 0 ? (
                    <p className="text-sm text-neutral-400 dark:text-neutral-500 text-center py-6">
                        {emptyLabel}
                    </p>
                ) : (
                    comments.map((comment) => (
                        <CommentCard
                            key={comment.id}
                            author={comment.author}
                            time={comment.time}
                            content={comment.content}
                        />
                    ))
                )}
            </div>

            {/* Composer — presentational only, not wired to submission logic */}
            <div className="flex items-center gap-2 px-5 py-3 border-t border-neutral-100 dark:border-neutral-800">
                <input
                    type="text"
                    disabled
                    placeholder="Add a comment…"
                    className={[
                        "flex-1 h-8 rounded-[4px] px-2.5 text-sm",
                        "border border-neutral-200 dark:border-neutral-700",
                        "bg-neutral-50 dark:bg-neutral-800",
                        "text-neutral-400 dark:text-neutral-500",
                        "placeholder:text-neutral-400 dark:placeholder:text-neutral-500",
                        "cursor-not-allowed",
                    ].join(" ")}
                />
                <button
                    type="button"
                    disabled
                    aria-label="Post comment"
                    className={[
                        "flex items-center justify-center h-8 w-8 rounded-[4px] shrink-0",
                        "bg-neutral-100 dark:bg-neutral-800",
                        "text-neutral-300 dark:text-neutral-600",
                        "cursor-not-allowed",
                    ].join(" ")}
                >
                    <Send size={14} strokeWidth={1.5} aria-hidden="true" />
                </button>
            </div>
        </div>
    );
}

export default CommentsSection;