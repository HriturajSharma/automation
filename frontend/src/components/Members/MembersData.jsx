import ElasticStack from "../ui/elastic-stack"

function MembersData() {
  const items = [
    {
      id: '1',
      name: 'Felix',
      image: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Felix',
    },
    {
      id: '2',
      name: 'Aneka',
      image: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Aneka',
    },
    {
      id: '3',
      name: 'Oliver',
      image: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Oliver',
    },
    {
      id: '4',
      name: 'Zoe',
      image: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Zoe',
    },
  ]

  return (
    <div className="flex items-center">
      <ElasticStack
        items={items}
        itemSize={46}
        overlap={12}
        pushForce={30}
      />

      {/* <AnimatedTooltip items={items} /> */}
    </div>
  )
}

export default MembersData