import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const EditCar = () => {
  const { carId } = useParams();
  const navigate = useNavigate();

  const [carData, setCarData] = useState({ name: '', carCode: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // گرفتن اطلاعات اولیه خودرو
  useEffect(() => {
    const fetchCar = async () => {
      try {
        const response = await axios.get(
          `https://ag.yuzportal.ir/api/v1/app/admin/Cars/${carId}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
              'X-Tenant-Sub': 'yuztech',
            },
          }
        );

        const { name, carCode } = response.data.result;
        setCarData({ name, carCode }); // فقط فیلدهای لازم
        setLoading(false);
      } catch (err) {
        setError(`خطا در بارگذاری اطلاعات خودرو: ${err.message}`);
        setLoading(false);
        console.error('خطا در دریافت اطلاعات:', err);
      }
    };

    fetchCar();
  }, [carId]);

  // ذخیره تغییرات
  const handleSave = async () => {
    if (!carData.name || !carData.carCode) {
      alert('لطفاً تمام فیلدها را پر کنید.');
      return;
    }

    const payload = {
      name: carData.name,
      carCode: carData.carCode,
    };

    console.log('Data being sent to the API:', payload);

    try {
      const response = await axios.put(
        `https://ag.yuzportal.ir/api/v1/app/admin/Cars/${carId}`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
            'X-Tenant-Sub': 'yuztech',
          },
        }
      );
      alert('تغییرات با موفقیت ذخیره شد!');
      navigate('/car-list'); // مسیر برگشت به لیست خودروها
    } catch (err) {
      console.error('خطا در ذخیره تغییرات:', err.response?.data || err.message);
      alert(`خطا در ذخیره تغییرات: ${err.response?.data?.message || err.message}`);
    }
  };

  // نمایش وضعیت بارگذاری یا خطا
  if (loading) return <p>در حال بارگذاری...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>ویرایش خودرو</h2>
      <form>
        <div>
          <label>نام خودرو:</label>
          <input
            type="text"
            value={carData.name}
            onChange={(e) => setCarData({ ...carData, name: e.target.value })}
          />
        </div>
        <div>
          <label>کد خودرو:</label>
          <input
            type="text"
            value={carData.carCode}
            onChange={(e) => setCarData({ ...carData, carCode: e.target.value })}
          />
        </div>
        <button type="button" onClick={handleSave}>
          ذخیره تغییرات
        </button>
      </form>
    </div>
  );
};

export default EditCar;