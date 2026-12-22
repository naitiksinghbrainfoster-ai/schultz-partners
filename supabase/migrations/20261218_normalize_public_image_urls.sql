do $$
declare
  image_path record;
  encoded_old_path text;
  encoded_parentheses_old_path text;
begin
  for image_path in
    select *
    from (values
      ('/img/Collaborative Office Document Review.png', '/img/collaborative-office-document-review.png'),
      ('/img/Collaborative Office Document Review.webp', '/img/collaborative-office-document-review.webp'),
      ('/img/Corporate Strategy Meeting and Action Plan (1).png', '/img/corporate-strategy-meeting-and-action-plan-1.png'),
      ('/img/Corporate Strategy Meeting and Action Plan (1).webp', '/img/corporate-strategy-meeting-and-action-plan-1.webp'),
      ('/img/Creative Collaboration at the Idea Board.png', '/img/creative-collaboration-at-the-idea-board.png'),
      ('/img/Creative Collaboration at the Idea Board.webp', '/img/creative-collaboration-at-the-idea-board.webp'),
      ('/img/Dusk Waterfront Executive Meeting.png', '/img/dusk-waterfront-executive-meeting.png'),
      ('/img/Dusk Waterfront Executive Meeting2.png', '/img/dusk-waterfront-executive-meeting-2.png'),
      ('/img/Executive Boardroom Discussion.png', '/img/executive-boardroom-discussion.png'),
      ('/img/Executive Boardroom Discussion.webp', '/img/executive-boardroom-discussion.webp'),
      ('/img/Focused Office Discussion.png', '/img/focused-office-discussion.png'),
      ('/img/Focused Office Discussion.webp', '/img/focused-office-discussion.webp'),
      ('/img/Modern Canal-Side Office Building.png', '/img/modern-canal-side-office-building.png'),
      ('/img/Modern Canal-Side Office Building.webp', '/img/modern-canal-side-office-building.webp'),
      ('/img/Modern Office Presentation Around the Table (1).png', '/img/modern-office-presentation-around-the-table-1.png'),
      ('/img/Modern Office Presentation Around the Table (1).webp', '/img/modern-office-presentation-around-the-table-1.webp'),
      ('/img/Post-Merger-Integration-Ablaufmodell (1) (1).png', '/img/post-merger-integration-ablaufmodell-1-1.png'),
      ('/img/Professional Portrait by a Bright Window.png', '/img/professional-portrait-by-a-bright-window.png'),
      ('/img/Professional Portrait by a Bright Window.webp', '/img/professional-portrait-by-a-bright-window.webp'),
      ('/img/Strategische Neuausrichtung im Konferenzraum (1).png', '/img/strategische-neuausrichtung-im-konferenzraum-1.png'),
      ('/img/Strategische Neuausrichtung im Konferenzraum (1).webp', '/img/strategische-neuausrichtung-im-konferenzraum-1.webp'),
      ('/img/Warm Minimalist Consultation Around Table.png', '/img/warm-minimalist-consultation-around-table.png'),
      ('/img/Warm Minimalist Consultation Around Table.webp', '/img/warm-minimalist-consultation-around-table.webp'),
      ('/img/Waterfront Office Meeting Dialogue.png', '/img/waterfront-office-meeting-dialogue.png'),
      ('/img/Waterfront Office Meeting Dialogue.webp', '/img/waterfront-office-meeting-dialogue.webp'),
      ('/img/Waterfront Office Meeting Dialogue2.png', '/img/waterfront-office-meeting-dialogue-2.png'),
      ('/img/White Serif S on Navy Blue.png', '/img/white-serif-s-on-navy-blue.png')
    ) as image_paths(old_path, new_path)
  loop
    encoded_old_path := replace(image_path.old_path, ' ', '%20');
    encoded_parentheses_old_path := replace(
      replace(encoded_old_path, '(', '%28'),
      ')',
      '%29'
    );

    update public.site_content
    set content_value = replace(
      replace(
        replace(content_value, image_path.old_path, image_path.new_path),
        encoded_old_path,
        image_path.new_path
      ),
      encoded_parentheses_old_path,
      image_path.new_path
    )
    where position(image_path.old_path in content_value) > 0
      or position(encoded_old_path in content_value) > 0
      or position(encoded_parentheses_old_path in content_value) > 0;

    update public.blog_posts
    set cover_image = replace(
      replace(
        replace(cover_image, image_path.old_path, image_path.new_path),
        encoded_old_path,
        image_path.new_path
      ),
      encoded_parentheses_old_path,
      image_path.new_path
    ),
    body = replace(
      replace(
        replace(body, image_path.old_path, image_path.new_path),
        encoded_old_path,
        image_path.new_path
      ),
      encoded_parentheses_old_path,
      image_path.new_path
    )
    where position(image_path.old_path in cover_image) > 0
      or position(encoded_old_path in cover_image) > 0
      or position(encoded_parentheses_old_path in cover_image) > 0
      or position(image_path.old_path in body) > 0
      or position(encoded_old_path in body) > 0
      or position(encoded_parentheses_old_path in body) > 0;

    update public.job_posts
    set image_url = replace(
      replace(
        replace(image_url, image_path.old_path, image_path.new_path),
        encoded_old_path,
        image_path.new_path
      ),
      encoded_parentheses_old_path,
      image_path.new_path
    ),
    description = replace(
      replace(
        replace(description, image_path.old_path, image_path.new_path),
        encoded_old_path,
        image_path.new_path
      ),
      encoded_parentheses_old_path,
      image_path.new_path
    )
    where position(image_path.old_path in image_url) > 0
      or position(encoded_old_path in image_url) > 0
      or position(encoded_parentheses_old_path in image_url) > 0
      or position(image_path.old_path in description) > 0
      or position(encoded_old_path in description) > 0
      or position(encoded_parentheses_old_path in description) > 0;
  end loop;
end;
$$;
