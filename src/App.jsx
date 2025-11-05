import { useState, useEffect } from 'react'

function App() {
  const [images, setImages] = useState([])
  const [filteredImages, setFilteredImages] = useState([])
  const [selectedColor, setSelectedColor] = useState('all')
  const [selectedSize, setSelectedSize] = useState('all')
  const [colors, setColors] = useState([])
  const [sizes, setSizes] = useState([])

  useEffect(() => {
    // Load catalog.json
    fetch('/images/catalog.json')
      .then(response => response.json())
      .then(data => {
        setImages(data)
        setFilteredImages(data)
        
        // Extract unique colors and sizes for filters
        const uniqueColors = [...new Set(data.map(img => img.color).filter(Boolean))]
        const uniqueSizes = [...new Set(data.map(img => img.size).filter(Boolean))]
        setColors(uniqueColors)
        setSizes(uniqueSizes)
      })
      .catch(error => console.error('Error loading catalog:', error))
  }, [])

  useEffect(() => {
    // Filter images based on selected tags
    let filtered = images

    if (selectedColor !== 'all') {
      filtered = filtered.filter(img => img.color === selectedColor)
    }

    if (selectedSize !== 'all') {
      filtered = filtered.filter(img => img.size === selectedSize)
    }

    setFilteredImages(filtered)
  }, [selectedColor, selectedSize, images])

  const handleColorChange = (color) => {
    setSelectedColor(color)
  }

  const handleSizeChange = (size) => {
    setSelectedSize(size)
  }

  const resetFilters = () => {
    setSelectedColor('all')
    setSelectedSize('all')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Image Gallery</h1>
        <p className="text-lg text-gray-600">Browse and filter images by color and size</p>
      </header>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-center gap-4 p-6 bg-gray-100 rounded-lg mb-6">
        <div className="flex items-center gap-2">
          <label className="font-semibold text-gray-700">Color:</label>
          <select 
            value={selectedColor} 
            onChange={(e) => handleColorChange(e.target.value)}
            className="px-4 py-2 border-2 border-gray-300 rounded-md bg-white text-base cursor-pointer hover:border-indigo-500 focus:outline-none focus:border-indigo-500 transition-colors"
          >
            <option value="all">All Colors</option>
            {colors.map(color => (
              <option key={color} value={color}>{color}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label className="font-semibold text-gray-700">Size:</label>
          <select 
            value={selectedSize} 
            onChange={(e) => handleSizeChange(e.target.value)}
            className="px-4 py-2 border-2 border-gray-300 rounded-md bg-white text-base cursor-pointer hover:border-indigo-500 focus:outline-none focus:border-indigo-500 transition-colors"
          >
            <option value="all">All Sizes</option>
            {sizes.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>

        <button 
          onClick={resetFilters}
          className="px-6 py-2 bg-indigo-600 text-white rounded-md font-medium hover:bg-indigo-700 transition-colors"
        >
          Reset Filters
        </button>
      </div>

      {/* Results Count */}
      <div className="text-center text-gray-600 mb-6">
        Showing {filteredImages.length} of {images.length} images
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-8">
        {filteredImages.map((image, index) => (
          <div 
            key={index} 
            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            <div className="w-full h-64 overflow-hidden bg-gray-200">
              <img 
                src={`/images/${image.title}`} 
                alt={image.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-base font-medium text-gray-900 mb-3 break-words">
                {image.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {image.color && (
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    {image.color}
                  </span>
                )}
                {image.size && (
                  <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                    {image.size}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredImages.length === 0 && (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600 mb-4">No images match the selected filters.</p>
          <button 
            onClick={resetFilters}
            className="px-6 py-3 bg-indigo-600 text-white rounded-md font-medium hover:bg-indigo-700 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  )
}

export default App
