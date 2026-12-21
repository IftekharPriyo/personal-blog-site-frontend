interface BlogTopicListProps {
  topics: Array<{ name: string; count: number }>;
}

export function BlogTopicList({ topics }: BlogTopicListProps) {
  if (topics.length === 0) {
    return null;
  }

  return (
    <div className="mt-6 text-[0.9375rem] text-muted-foreground">
      <h2 className="sr-only">Topics, with the number of articles</h2>
      <ul className="flex flex-wrap gap-x-5 gap-y-1">
        {topics.map((topic) => (
          <li key={topic.name}>
            {topic.name} ({topic.count})
          </li>
        ))}
      </ul>
    </div>
  );
}
