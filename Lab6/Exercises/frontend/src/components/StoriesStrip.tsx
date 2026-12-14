import type { StoryProps } from "../types/post";

interface Props {
  stories: StoryProps[];
}

export default function StoriesStrip({ stories }: Props) {
  return (
    <section className="panel stories-panel" aria-label="Community stories">
      <div className="section-heading">
        <h2>Community stories</h2>
        <span>{stories.length} members</span>
      </div>

      <div className="stories">
        {stories.map((story) => (
          <div className="story" key={story.id}>
            <div className="story-avatar">
              {story.imageUrl ? (
                <img src={story.imageUrl} alt="" />
              ) : (
                story.username.slice(0, 2).toUpperCase()
              )}
            </div>
            <span>{story.username}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
